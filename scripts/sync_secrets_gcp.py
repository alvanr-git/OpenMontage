"""Sync OpenMontage/.env and key provider API keys with GCP Secret Manager (agentceo-505811).

Usage:
    python scripts/sync_secrets_gcp.py push   # Save local .env + individual keys to GCP Secret Manager
    python scripts/sync_secrets_gcp.py pull   # Pull secrets from GCP Secret Manager into local .env
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
from pathlib import Path

GCP_PROJECT = "agentceo-505811"
BUNDLE_SECRET = "openmontage-env"
INDIVIDUAL_SECRETS = {
    "HEYGEN_API_KEY": "heygen-api-key",
    "ELEVENLABS_API_KEY": "elevenlabs-api-key",
}

REPO_ROOT = Path(__file__).resolve().parent.parent
ENV_PATH = REPO_ROOT / ".env"


def _gcloud() -> str:
    exe = shutil.which("gcloud") or shutil.which("gcloud.cmd")
    if not exe:
        raise RuntimeError("gcloud CLI not found on PATH. Install Google Cloud SDK and run `gcloud auth login`.")
    return exe


def _secret_exists(project: str, name: str) -> bool:
    r = subprocess.run(
        [_gcloud(), "secrets", "describe", name, f"--project={project}"],
        capture_output=True,
        text=True,
    )
    return r.returncode == 0


def _put_secret(project: str, name: str, value: str) -> None:
    if not _secret_exists(project, name):
        subprocess.run(
            [
                _gcloud(),
                "secrets",
                "create",
                name,
                "--replication-policy=automatic",
                f"--project={project}",
            ],
            check=True,
            capture_output=True,
            text=True,
        )
        action = "Created"
    else:
        action = "Updated"

    subprocess.run(
        [
            _gcloud(),
            "secrets",
            "versions",
            "add",
            name,
            "--data-file=-",
            f"--project={project}",
        ],
        input=value.encode("utf-8"),
        check=True,
        capture_output=True,
    )
    print(f"  [{action}] secret `{name}` in project `{project}`")


def _get_secret(project: str, name: str) -> str | None:
    r = subprocess.run(
        [
            _gcloud(),
            "secrets",
            "versions",
            "access",
            "latest",
            f"--secret={name}",
            f"--project={project}",
        ],
        capture_output=True,
    )
    if r.returncode != 0:
        return None
    return r.stdout.decode("utf-8")


def _parse_env(text: str) -> dict[str, str]:
    out: dict[str, str] = {}
    for line in text.splitlines():
        s = line.strip()
        if not s or s.startswith("#") or "=" not in s:
            continue
        k, v = s.split("=", 1)
        out[k.strip()] = v.strip().strip('"').strip("'")
    return out


def _upsert_env_line(text: str, key: str, value: str) -> str:
    lines = text.splitlines()
    replaced = False
    out = []
    for line in lines:
        if line.startswith(f"{key}="):
            out.append(f"{key}={value}")
            replaced = True
        else:
            out.append(line)
    if not replaced:
        out.append(f"{key}={value}")
    return "\n".join(out) + "\n"


def push(project: str) -> None:
    if not ENV_PATH.exists():
        raise FileNotFoundError(f"Missing {ENV_PATH}")
    raw = ENV_PATH.read_text(encoding="utf-8")
    parsed = _parse_env(raw)

    print(f"Pushing OpenMontage secrets to GCP project `{project}`...")
    _put_secret(project, BUNDLE_SECRET, raw)
    for env_key, secret_name in INDIVIDUAL_SECRETS.items():
        val = parsed.get(env_key, "")
        if val:
            _put_secret(project, secret_name, val)
        else:
            print(f"  [Skipped] {env_key} is empty in local .env")
    print("Done.")


def pull(project: str) -> None:
    print(f"Pulling OpenMontage secrets from GCP project `{project}`...")
    bundle = _get_secret(project, BUNDLE_SECRET)
    if bundle is None:
        raise RuntimeError(f"Secret `{BUNDLE_SECRET}` not found in project `{project}`.")

    # Overlay latest individual secrets in case they were rotated independently
    merged = bundle
    for env_key, secret_name in INDIVIDUAL_SECRETS.items():
        val = _get_secret(project, secret_name)
        if val:
            merged = _upsert_env_line(merged, env_key, val.strip())

    ENV_PATH.write_text(merged, encoding="utf-8")
    print(f"  [Wrote] {ENV_PATH} (gitignored)")
    print("Done.")


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync OpenMontage .env with GCP Secret Manager.")
    parser.add_argument("action", choices=["push", "pull"])
    parser.add_argument("--project", default=GCP_PROJECT)
    args = parser.parse_args()

    if args.action == "push":
        push(args.project)
    else:
        pull(args.project)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
