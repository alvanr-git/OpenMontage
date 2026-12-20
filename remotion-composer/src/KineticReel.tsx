import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

const { fontFamily: montserrat } = loadMontserrat("normal", {
  weights: ["800", "900"],
  subsets: ["latin"],
});
const { fontFamily: playfairItalic } = loadPlayfair("italic", {
  weights: ["700", "800"],
  subsets: ["latin"],
});
const { fontFamily: anton } = loadAnton("normal", {
  weights: ["400"],
  subsets: ["latin"],
});
const { fontFamily: jakarta } = loadJakarta("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export interface KineticLine {
  text: string;
  variant: "serifLead" | "megaGradient" | "heavyWhite" | "serifSub";
  fontSize?: number;
  delayFrames?: number;
  tiltDeg?: number;
  marginTop?: number;
}

export interface KineticGroup {
  startSec: number;
  endSec: number;
  lines: KineticLine[];
}

export interface HudStat {
  value: string;
  label: string;
  accent?: "gold" | "teal";
}

export interface KineticReelProps {
  videoSrc?: string;
  bgmSrc?: string;
  bgmVolume?: number;
  hudStats?: HudStat[];
  groups?: KineticGroup[];
  punchInSeconds?: number[];
  focalPoint?: string;
  grade?: boolean;
}

const TopHudCard: React.FC<{ stat: HudStat; delayFrames: number }> = ({
  stat,
  delayFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - delayFrames);
  const pop = spring({
    frame: f,
    fps,
    config: { damping: 13, stiffness: 210, mass: 0.7 },
  });
  const isTeal = stat.accent === "teal";
  const borderColor = isTeal ? "#2DD4BF" : "#F59E0B";
  const valueColor = isTeal ? "#5EEAD4" : "#FDE047";

  return (
    <div
      style={{
        opacity: interpolate(pop, [0, 0.35, 1], [0, 1, 1]),
        transform: `translateY(${interpolate(pop, [0, 1], [-42, 0])}px) scale(${interpolate(pop, [0, 1], [0.78, 1])})`,
        background: "rgba(11, 20, 38, 0.82)",
        border: `2.5px solid ${borderColor}`,
        borderRadius: 22,
        padding: "16px 26px",
        textAlign: "center",
        boxShadow: "0 14px 32px rgba(0, 0, 0, 0.45)",
        minWidth: 215,
      }}
    >
      <div
        style={{
          fontFamily: anton,
          fontSize: 52,
          lineHeight: 1,
          color: valueColor,
          letterSpacing: "0.02em",
        }}
      >
        {stat.value}
      </div>
      <div
        style={{
          fontFamily: jakarta,
          fontWeight: 800,
          fontSize: 19,
          color: "#E2E8F0",
          letterSpacing: "0.08em",
          marginTop: 6,
        }}
      >
        {stat.label}
      </div>
    </div>
  );
};

const KineticCaptionGroup: React.FC<{
  group: KineticGroup;
  durationFrames: number;
}> = ({ group, durationFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitStart = Math.max(0, durationFrames - 6);
  const exitProgress = interpolate(frame, [exitStart, durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const groupOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const groupScale = interpolate(exitProgress, [0, 1], [1, 0.9]);
  const groupY = interpolate(exitProgress, [0, 1], [0, -18]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 265,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          opacity: groupOpacity,
          transform: `translateY(${groupY}px) scale(${groupScale})`,
          textAlign: "center",
          lineHeight: 0.88,
          filter: "drop-shadow(0 12px 28px rgba(0, 0, 0, 0.58))",
          width: "92%",
        }}
      >
        {group.lines.map((line, idx) => {
          const delay = line.delayFrames ?? idx * 4;
          const lf = Math.max(0, frame - delay);
          const pop = spring({
            frame: lf,
            fps,
            config: { damping: 11, stiffness: 250, mass: 0.65 },
          });
          const scale = interpolate(pop, [0, 1], [0.66, 1]);
          const ty = interpolate(pop, [0, 1], [34, 0]);
          const opacity = interpolate(lf, [0, 3], [0, 1], {
            extrapolateRight: "clamp",
          });
          const tilt = line.tiltDeg ?? 0;

          let style: React.CSSProperties = {
            opacity,
            transform: `translateY(${ty}px) scale(${scale}) rotate(${tilt}deg)`,
            marginTop: line.marginTop ?? 0,
            display: "block",
          };

          if (line.variant === "serifLead") {
            style = {
              ...style,
              fontFamily: playfairItalic,
              fontStyle: "italic",
              fontWeight: 800,
              fontSize: line.fontSize ?? 84,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              position: "relative",
              zIndex: 3,
            };
          } else if (line.variant === "megaGradient") {
            style = {
              ...style,
              fontFamily: montserrat,
              fontWeight: 900,
              fontSize: line.fontSize ?? 174,
              letterSpacing: "-0.045em",
              background:
                "linear-gradient(135deg, #FFE07D 0%, #FFB82E 45%, #38BDF8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              position: "relative",
              zIndex: 2,
              padding: "4px 14px",
            };
          } else if (line.variant === "heavyWhite") {
            style = {
              ...style,
              fontFamily: montserrat,
              fontWeight: 900,
              fontSize: line.fontSize ?? 124,
              color: "#FFFFFF",
              letterSpacing: "-0.03em",
              textShadow: "0 8px 24px rgba(0,0,0,0.48)",
              position: "relative",
              zIndex: 3,
            };
          } else {
            style = {
              ...style,
              fontFamily: playfairItalic,
              fontStyle: "italic",
              fontWeight: 700,
              fontSize: line.fontSize ?? 74,
              color: "#FDE68A",
              letterSpacing: "-0.01em",
              position: "relative",
              zIndex: 3,
            };
          }

          return (
            <span key={idx} style={style}>
              {line.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Reusable 9:16 Style A Kinetic Multi-Font Reel composition:
 * - Face-tracked continuous push-in + beat-synced spring punch-ins
 * - Playfair Display italic + gradient Montserrat Black spring-pop captions
 * - Optional staggered top HUD stat cards + ducked BGM
 */
export const KineticReel: React.FC<KineticReelProps> = ({
  videoSrc = "",
  bgmSrc,
  bgmVolume = 0.085,
  hudStats = [],
  groups = [],
  punchInSeconds = [],
  focalPoint = "50% 42%",
  grade = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const basePush = interpolate(frame, [0, durationInFrames], [1.0, 1.045], {
    extrapolateRight: "clamp",
  });
  let punchDelta = 0;
  for (const sec of punchInSeconds) {
    const startF = Math.round(sec * fps);
    if (frame >= startF) {
      const p = spring({
        frame: frame - startF,
        fps,
        config: { damping: 14, stiffness: 160, mass: 0.8 },
      });
      punchDelta += p * 0.055;
    }
  }
  const totalScale = basePush + punchDelta;
  const driftX = Math.sin(frame / 19) * 3.5;
  const driftY = Math.cos(frame / 23) * 2.5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1426", overflow: "hidden" }}>
      {videoSrc && (
        <AbsoluteFill
          style={{
            transformOrigin: focalPoint,
            transform: `scale(${totalScale}) translate3d(${driftX}px, ${driftY}px, 0)`,
            filter: grade
              ? "contrast(1.06) saturate(1.09) brightness(1.01)"
              : "none",
          }}
        >
          <OffthreadVideo
            src={staticFile(videoSrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </AbsoluteFill>
      )}

      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 85% 32% at 50% 66%, rgba(8,14,26,0.44) 0%, rgba(8,14,26,0) 72%)",
          pointerEvents: "none",
        }}
      />

      {hudStats.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: 175,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 18,
            zIndex: 10,
          }}
        >
          {hudStats.map((stat, i) => (
            <TopHudCard key={i} stat={stat} delayFrames={5 + i * 4} />
          ))}
        </div>
      )}

      {groups.map((g, idx) => {
        const from = Math.max(0, Math.round(g.startSec * fps));
        const dur = Math.max(1, Math.round((g.endSec - g.startSec) * fps));
        return (
          <Sequence key={idx} from={from} durationInFrames={dur}>
            <KineticCaptionGroup group={g} durationFrames={dur} />
          </Sequence>
        );
      })}

      {bgmSrc && <Audio src={staticFile(bgmSrc)} volume={bgmVolume} loop />}
    </AbsoluteFill>
  );
};
