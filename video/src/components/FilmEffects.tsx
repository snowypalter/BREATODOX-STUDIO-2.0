import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS, PALETTE } from '../theme';

/**
 * Movie-style 2.39:1 Anamorphic Letterbox Bars
 */
export const AnamorphicLetterbox: React.FC<{
  barHeight?: number;
  fadeInFrames?: number;
}> = ({ barHeight = 106, fadeInFrames = 24 }) => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const currentHeight = interpolate(reveal, [0, 1], [180, barHeight]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 80 }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: currentHeight,
          backgroundColor: '#07070A',
          borderBottom: '1px solid rgba(179, 154, 227, 0.24)',
          boxShadow: '0 12px 40px rgba(0, 0, 0, 0.72)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: currentHeight,
          backgroundColor: '#07070A',
          borderTop: '1px solid rgba(179, 154, 227, 0.24)',
          boxShadow: '0 -12px 40px rgba(0, 0, 0, 0.72)',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Film Color Grade + Purple Aura Split-Tone + Vignette + Animated 35mm Grain
 */
export const FilmGradeOverlay: React.FC<{
  grainOpacity?: number;
  auraIntensity?: number;
}> = ({ grainOpacity = 0.08, auraIntensity = 0.22 }) => {
  const frame = useCurrentFrame();
  const shiftX = (frame * 173) % 512;
  const shiftY = (frame * 271) % 512;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 65 }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 76% 24%, rgba(179, 154, 227, ${auraIntensity}) 0%, transparent 52%), radial-gradient(circle at 18% 82%, rgba(109, 78, 166, 0.26) 0%, transparent 60%)`,
          mixBlendMode: 'screen',
        }}
      />

      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, transparent 52%, rgba(6, 6, 9, 0.72) 100%)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: grainOpacity,
          mixBlendMode: 'overlay',
          backgroundImage: `url(${staticFile('media/film-grain.png')})`,
          backgroundRepeat: 'repeat',
          backgroundPosition: `${shiftX}px ${shiftY}px`,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Anamorphic Horizontal Lens Flare Sweep
 */
export const AnamorphicFlare: React.FC<{
  triggerFrame: number;
  duration?: number;
  yPercent?: number;
  color?: string;
}> = ({
  triggerFrame,
  duration = 28,
  yPercent = 48,
  color = 'rgba(179, 154, 227, 0.68)',
}) => {
  const frame = useCurrentFrame();
  const rel = frame - triggerFrame;
  if (rel < 0 || rel > duration) return null;

  const progress = rel / duration;
  const opacity = Math.sin(progress * Math.PI) * 0.85;
  const translateX = interpolate(progress, [0, 1], [-450, 450]);
  const scaleX = interpolate(Math.sin(progress * Math.PI), [0, 1], [0.6, 1.35]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 70, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          top: `${yPercent}%`,
          left: '50%',
          width: 1400,
          height: 4,
          marginLeft: -700,
          marginTop: -2,
          opacity,
          transform: `translateX(${translateX}px) scaleX(${scaleX})`,
          background: `linear-gradient(90deg, transparent 0%, ${color} 35%, #F0EFEA 50%, rgba(109, 78, 166, 0.8) 65%, transparent 100%)`,
          filter: 'blur(2px)',
          boxShadow: `0 0 36px 8px ${color}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: `${yPercent}%`,
          left: '50%',
          width: 520,
          height: 120,
          marginLeft: -260,
          marginTop: -60,
          opacity: opacity * 0.45,
          transform: `translateX(${translateX * 0.7}px)`,
          background: `radial-gradient(ellipse at center, rgba(179, 154, 227, 0.5) 0%, transparent 70%)`,
          filter: 'blur(24px)',
          mixBlendMode: 'screen',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Purple Obsidian Light Leak Transition
 */
export const LightLeakFlash: React.FC<{
  triggerFrame: number;
  duration?: number;
}> = ({ triggerFrame, duration = 20 }) => {
  const frame = useCurrentFrame();
  const rel = frame - triggerFrame;
  if (rel < 0 || rel > duration) return null;

  const progress = rel / duration;
  const opacity = Math.sin(progress * Math.PI) * 0.56;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        zIndex: 75,
        opacity,
        mixBlendMode: 'screen',
        background:
          'radial-gradient(circle at 22% 35%, rgba(179, 154, 227, 0.85) 0%, rgba(109, 78, 166, 0.52) 38%, transparent 74%)',
      }}
    />
  );
};

/**
 * Celestial Orbital Disc & Compass Ornament (NYX Editorial Geometry)
 */
export const CelestialOrbitalHalo: React.FC<{
  size?: number;
  opacity?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ size = 480, opacity = 0.24, color = PALETTE.lavender, style }) => {
  const frame = useCurrentFrame();
  const rot = frame * 0.16;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      stroke={color}
      strokeWidth={0.85}
      style={{
        opacity,
        transform: `rotate(${rot}deg)`,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <circle cx="110" cy="110" r="38" strokeOpacity="0.6" />
      <circle cx="110" cy="110" r="70" strokeDasharray="3 5" />
      <circle cx="110" cy="110" r="102" />
      <path d="M110 8v204M8 110h204" strokeOpacity="0.5" />
      <path d="M38 38l144 144M182 38L38 182" strokeOpacity="0.28" />
      <circle cx="110" cy="8" r="2.6" fill={color} />
      <circle cx="110" cy="212" r="2.6" fill={color} />
      <circle cx="8" cy="110" r="2.6" fill={color} />
      <circle cx="212" cy="110" r="2.6" fill={color} />
    </svg>
  );
};

/**
 * Director's Cinema Viewfinder HUD (Timecode + Chapter Marker)
 */
export const CinemaHUD: React.FC<{
  chapterLabel: string;
  reelLabel?: string;
}> = ({ chapterLabel, reelLabel = 'REEL 01 // OBSIDIAN ANAMORPHIC' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalSeconds = Math.floor(frame / fps);
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  const remFrames = String(frame % fps).padStart(2, '0');
  const blink = Math.floor(frame / 15) % 2 === 0;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        zIndex: 85,
        padding: '32px 56px',
        justifyContent: 'space-between',
        fontFamily: FONTS.mono,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 13,
          letterSpacing: '0.16em',
          color: 'rgba(240, 239, 234, 0.78)',
          textTransform: 'uppercase',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: PALETTE.lavender,
              opacity: blink ? 1 : 0.3,
              boxShadow: `0 0 12px ${PALETTE.lavender}`,
            }}
          />
          <span>{reelLabel}</span>
        </div>
        <div style={{ color: PALETTE.lavenderSoft }}>{chapterLabel}</div>
        <div>{`TC 00:${mins}:${secs}:${remFrames}`}</div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 12,
          letterSpacing: '0.18em',
          color: 'rgba(200, 195, 214, 0.58)',
          textTransform: 'uppercase',
        }}
      >
        <span>PURPLE OBSIDIAN GRADE // 2.39:1</span>
        <span>NUR ABDULLAH KHOLIQ · PORTFOLIO SHOWREEL</span>
        <span>48KHZ STEREO SFX</span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Smooth Spring Reveal Text Wrapper
 */
export const KineticLine: React.FC<{
  delay?: number;
  children: React.ReactNode;
  yOffset?: number;
  style?: React.CSSProperties;
}> = ({ delay = 0, children, yOffset = 34, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const prog = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 110, mass: 0.9 },
  });

  const translateY = interpolate(prog, [0, 1], [yOffset, 0]);
  const opacity = interpolate(prog, [0, 0.55, 1], [0, 0.85, 1]);

  return (
    <div
      style={{
        transform: `translateY(${translateY}px)`,
        opacity,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
