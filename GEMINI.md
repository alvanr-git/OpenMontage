# OpenMontage — Antigravity Workspace Guidelines (`GEMINI.md`)

> **MANDATORY FIRST STEP:** Read **[AGENT_GUIDE.md](./AGENT_GUIDE.md)** before responding to ANY video production or creative request. Every video production request MUST go through the OpenMontage pipeline system (`pipeline_defs/`).

## 1. Standalone Architecture & Operating Rules
- **Canonical Operating Guide:** [AGENT_GUIDE.md](./AGENT_GUIDE.md) (onboarding, reference-video analysis, Rule Zero pipeline execution, stage directors).
- **Project Context:** [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) (architecture, key files, Remotion / HyperFrames / FFmpeg conventions).
- **Local / Hybrid Studio:** OpenMontage runs locally as an agentic video production studio (Python 3.10+ & Node.js 20+).

## 2. PropSpyandCEO Ecosystem Integration
- **Supported Brands:** `propertyspy` and `alvanassets` (optional playbooks: `propertyspy-editorial`, `assets-with-alvan`; optional creative frameworks in `skills/creative/real-estate-viral-frameworks.md` — always selectable, never forced).
- **Ecosystem Handoff & Publisher:** `tools/publishers/propspy_publisher.py` connects OpenMontage to the shared landed Google Sheet (`1a4Z0xoSIe4bwlqIeSpLo6xBwGAZjN7ScLsqEo5aKCV0`) and ecosystem media pool (initialized via `python eco.py handoff-video --topic "..." --brand [alvanassets|propertyspy]` in `../PropSpyandCEO`).
- **Social Publishing Target (Self-Hosted):** Postiz at `https://social.136.112.173.189.nip.io` (GCP VM `chatbotx-server`, `136.112.173.189`) holds the connected Instagram, Facebook, and YouTube channels for both `@propertyspy` / `@sgpropertyspy` and `@alvanrealgram` / `@assetswithalvan`.

## 3. Git & Model Standards
- **Remote:** `https://github.com/alvanr-git/OpenMontage.git` (`main`). Pull first (`git pull origin main`) and push after completing changes.
- **Gemini Models:** Use `@google/genai` / `google-genai` with current non-deprecated models (`gemini-flash-latest` / `gemini-3.8-flash`, `gemini-pro-latest`).
