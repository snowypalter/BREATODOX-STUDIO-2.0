import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FONTS, PALETTE } from '../theme';

const CODE_LINES = [
  'const hygieia = createChalice({ motif: "greek-meander", serpent: "coiled", spin: "360deg" }); // rx.verify(BPOM)',
  'function clinicalCraft(care, design) { return { precision: 0.998, theme: "obsidian-alabaster", live: true }; }',
  'import { Kylix, AsclepiusSerpent, CelestialDisc } from "@nak/apothecary-motion"; /* S1 Farmasi Klinis */',
  '<CapabilityCard hover="lift-2px" spotlight={activeBadge} exportCV="A4-Executive-PDF" />',
  'export async function deployPortfolio({ qrOutro, themeToggle, sfx }) { return await renderMinimal(60); }',
];

const CAPABILITY_CARDS = [
  {
    code: '01',
    title: 'Clinical Pharmacy',
    sub: 'PIO · Dagusibu · Compounding',
    badges: ['Dispensing', 'Apotek LakuFarma'],
    spotlight: 'Dispensing & PIO — Edukasi pasien berbasis bukti klinis BPOM.',
  },
  {
    code: '02',
    title: 'Health Web Apps',
    sub: 'Clinical UX · Precision Tools',
    badges: ['Ruang Obat', 'TENSI CARE'],
    spotlight: 'TENSI CARE — Kalkulator MAP & kategori hipertensi ACC/AHA.',
  },
  {
    code: '03',
    title: 'Creative Direction',
    sub: 'Editorial · Motion · Visuals',
    badges: ['Canva & CapCut', 'Showreel'],
    spotlight: 'Canva & CapCut — Produksi visual kampanye farmasi & reels.',
  },
  {
    code: '04',
    title: 'Live Commerce',
    sub: 'Winfield BSD · Host',
    badges: ['Live Host', 'Conversion'],
    spotlight: 'Live Host — Komunikasi interaktif produk & edukasi audiens.',
  },
];

// Deterministic Code-128 style minimalist barcode bar widths
const BARCODE_WEIGHTS = [
  3, 1, 2, 1, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 2, 1, 3, 1, 2, 1, 1, 3, 2, 1,
  1, 2, 1, 3, 1, 2, 2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3,
];

function buildMeanderSegments(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  count: number
): string {
  const step = (Math.PI * 2) / count;
  const p = (r: number, a: number) =>
    `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  let d = '';
  for (let i = 0; i < count; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.25;
    const a2 = a0 + step * 0.52;
    const a3 = a0 + step * 0.78;
    const a4 = a0 + step * 0.96;
    const rMid = (rInner + rOuter) * 0.5;
    d += `M ${p(rInner, a0)} L ${p(rOuter, a0)} L ${p(rOuter, a3)} L ${p(rMid, a3)} L ${p(rMid, a1)} L ${p(rInner + 3, a1)} L ${p(rInner + 3, a2)} L ${p(rInner, a4)} `;
  }
  return d;
}

const MEANDER_D = buildMeanderSegments(200, 200, 146, 166, 20);

const CelestialAlchemyDisc: React.FC<{ frame: number; size?: number }> = ({
  frame,
  size = 540,
}) => {
  const outerRot = frame * 0.22;
  const innerRot = -frame * 0.34;
  const particles = Array.from({ length: 10 }, (_, idx) => {
    const angle = ((idx * 36 + frame * 0.85) * Math.PI) / 180;
    const radius = idx % 2 === 0 ? 96 : 74;
    const x = 120 + radius * Math.cos(angle);
    const y = 120 + radius * Math.sin(angle);
    const tailAngle = angle - 0.18;
    const tx = 120 + radius * Math.cos(tailAngle);
    const ty = 120 + radius * Math.sin(tailAngle);
    return { x, y, tx, ty, r: idx % 3 === 0 ? 2.4 : 1.6, op: 0.48 + (idx % 3) * 0.2 };
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      style={{ overflow: 'visible', pointerEvents: 'none' }}
    >
      <defs>
        <radialGradient id="alchemyCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(179, 154, 227, 0.34)" />
          <stop offset="52%" stopColor="rgba(109, 78, 166, 0.16)" />
          <stop offset="100%" stopColor="rgba(12, 12, 16, 0)" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="108" fill="url(#alchemyCoreGlow)" />
      <g transform={`rotate(${outerRot} 120 120)`}>
        <circle
          cx="120"
          cy="120"
          r="98"
          stroke={PALETTE.lavender}
          strokeOpacity="0.45"
          strokeWidth="0.9"
          strokeDasharray="6 6"
        />
        <circle
          cx="120"
          cy="120"
          r="84"
          stroke={PALETTE.purpleBright}
          strokeOpacity="0.32"
          strokeWidth="0.7"
        />
        <path
          d="M120 14v212M14 120h212"
          stroke={PALETTE.lavender}
          strokeOpacity="0.18"
          strokeWidth="0.7"
        />
      </g>
      <g transform={`rotate(${innerRot} 120 120)`}>
        <circle
          cx="120"
          cy="120"
          r="64"
          stroke={PALETTE.lavenderSoft}
          strokeOpacity="0.5"
          strokeWidth="0.8"
          strokeDasharray="2 5"
        />
        <polygon
          points="120,62 170,150 70,150"
          stroke={PALETTE.lavender}
          strokeOpacity="0.22"
          strokeWidth="0.75"
        />
        <polygon
          points="120,178 170,90 70,90"
          stroke={PALETTE.lavender}
          strokeOpacity="0.16"
          strokeWidth="0.75"
        />
      </g>
      {particles.map((pt, i) => (
        <g key={i}>
          <line
            x1={pt.tx}
            y1={pt.ty}
            x2={pt.x}
            y2={pt.y}
            stroke={PALETTE.lavenderSoft}
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeOpacity={pt.op * 0.55}
          />
          <circle cx={pt.x} cy={pt.y} r={pt.r} fill={PALETTE.lavenderSoft} opacity={pt.op} />
        </g>
      ))}
    </svg>
  );
};

const GreekHygieiaVector: React.FC<{ frame: number; size?: number }> = ({
  frame,
  size = 500,
}) => {
  const ringSpin = frame * 0.42;
  const innerSpin = -frame * 0.55;
  const chaliceBob = Math.sin(frame * 0.08) * 5;
  const chaliceYaw = Math.sin(frame * 0.045) * 14;

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 400 400"
        fill="none"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <radialGradient id="hygieiaMist" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(179,154,227,0.28)" />
            <stop offset="65%" stopColor="rgba(109,78,166,0.08)" />
            <stop offset="100%" stopColor="rgba(12,12,16,0)" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="185" fill="url(#hygieiaMist)" />
        {/* Minimalist graffiti crown & brush slash */}
        <path
          d="M58 268 C118 318, 206 336, 306 302"
          stroke={PALETTE.purpleBright}
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.32"
        />
        <path
          d="M112 316 v28 a3 3 0 0 0 6 0 v-28 Z M278 312 v34 a3 3 0 0 0 6 0 v-34 Z"
          fill={PALETTE.lavender}
          opacity="0.34"
        />
        <g transform={`rotate(${ringSpin} 200 200)`}>
          <circle
            cx="200"
            cy="200"
            r="170"
            stroke={PALETTE.lavender}
            strokeWidth="1"
            strokeDasharray="6 4"
            opacity="0.48"
          />
          <path d={MEANDER_D} stroke={PALETTE.lavender} strokeWidth="1.9" opacity="0.72" />
        </g>
        <g transform={`rotate(${innerSpin} 200 200)`}>
          <circle
            cx="200"
            cy="200"
            r="128"
            stroke={PALETTE.lavenderSoft}
            strokeWidth="1"
            strokeDasharray="2 7"
            opacity="0.52"
          />
        </g>
      </svg>

      {/* Center rotating Kylix & Coiled Serpent */}
      <svg
        width={size * 0.86}
        height={size * 0.86}
        viewBox="0 0 400 400"
        fill="none"
        style={{
          transform: `translateY(${chaliceBob}px) perspective(700px) rotateY(${chaliceYaw}deg)`,
          filter: 'drop-shadow(0 18px 40px rgba(109, 78, 166, 0.38))',
        }}
      >
        <g stroke={PALETTE.lavenderSoft} strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M148 148 C116 144, 112 114, 134 112 C145 111, 150 124, 141 130"
            strokeWidth="3.4"
          />
          <path
            d="M252 148 C284 144, 288 114, 266 112 C255 111, 250 124, 259 130"
            strokeWidth="3.4"
          />
          <ellipse cx="200" cy="142" rx="54" ry="10.5" strokeWidth="3" fill="#16151C" />
          <path
            d="M146 142 C149 178, 174 194, 200 196 C226 194, 251 178, 254 142"
            strokeWidth="3.4"
            fill="#16151C"
          />
          <path
            d="M155 158 L166 165 L177 158 L188 165 L200 158 L212 165 L223 158 L234 165 L245 158"
            strokeWidth="2"
            opacity="0.86"
          />
          <path d="M192 196 L189 250 M200 196 L200 250 M208 196 L211 250" strokeWidth="2.8" />
          <path d="M172 250 H228 L234 259 H166 Z" strokeWidth="2.8" fill="#16151C" />
          <path d="M156 259 H244 L249 268 H151 Z" strokeWidth="3" fill="#16151C" />
        </g>

        {/* Sacred Coiled Serpent */}
        <path
          d="M177 247 C164 238, 174 224, 204 222 C226 220, 224 205, 198 202 C176 199, 178 184, 208 181 C234 178, 240 156, 232 132 C226 112, 204 96, 184 106 C172 112, 169 124, 177 132"
          stroke={PALETTE.lavender}
          strokeWidth="6.2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="177" cy="132" r="5" fill={PALETTE.alabaster} />
        <circle cx="174.5" cy="131" r="1.4" fill={PALETTE.bgBase} />
      </svg>
    </div>
  );
};

export const PortfolioMinimalShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Master fade in/out
  const masterOpacity = interpolate(
    frame,
    [0, 12, durationInFrames - 18, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Scene opacities (smooth cross-dissolves)
  const s1Opacity = interpolate(frame, [0, 14, 130, 146], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const s2Opacity = interpolate(frame, [136, 152, 266, 282], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const s3Opacity = interpolate(frame, [272, 288, 412, 428], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const s4Opacity = interpolate(frame, [418, 434, 550, 566], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const s5Opacity = interpolate(frame, [556, 576], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Scene 4 Theme Morph Progress (Obsidian -> Alabaster at frame 468..505, then morphs back softly into Scene 5)
  const themeMorph =
    frame >= 420 && frame < 570
      ? interpolate(frame, [468, 504], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  const activeBg =
    frame >= 420 && frame < 566
      ? interpolateColors(themeMorph, [0, 1], ['#0C0C10', '#F0EFEA'])
      : '#0C0C10';
  const activeInk =
    frame >= 420 && frame < 566
      ? interpolateColors(themeMorph, [0, 1], ['#F0EFEA', '#14121A'])
      : '#F0EFEA';
  const activeMuted =
    frame >= 420 && frame < 566
      ? interpolateColors(themeMorph, [0, 1], ['#A79EC0', '#5E586F'])
      : '#A79EC0';
  const activeAccent =
    frame >= 420 && frame < 566
      ? interpolateColors(themeMorph, [0, 1], ['#B39AE3', '#6D4EA6'])
      : '#B39AE3';
  const activeLine =
    frame >= 420 && frame < 566
      ? interpolateColors(
          themeMorph,
          [0, 1],
          ['rgba(240, 239, 234, 0.14)', 'rgba(20, 18, 26, 0.14)']
        )
      : 'rgba(240, 239, 234, 0.14)';

  const chapterText =
    frame < 140
      ? '01 // REAL PORTRAIT & CELESTIAL DISC'
      : frame < 276
      ? '02 // GREEK HYGIEIA & CODE STREAM'
      : frame < 422
      ? '03 // INTERACTIVE BADGES & A4 CV'
      : frame < 560
      ? '04 // OBSIDIAN ↔ ALABASTER THEME'
      : '05 // QUICK QR BARCODE OUTRO';

  // Scene 1 motion
  const s1Spring = spring({ frame: frame - 6, fps, config: { damping: 20, stiffness: 95 } });
  const heroFloatY = Math.sin(frame * 0.05) * 6;

  // Scene 2 motion
  const s2Spring = spring({ frame: frame - 142, fps, config: { damping: 20, stiffness: 95 } });

  // Scene 3 interactive badge stepper
  const s3Spring = spring({ frame: frame - 278, fps, config: { damping: 22, stiffness: 100 } });
  const activeCardIndex = frame < 332 ? 0 : frame < 366 ? 1 : 2;
  const activeCard = CAPABILITY_CARDS[activeCardIndex];

  // Scene 4 switch pill spring
  const togglePressed = spring({
    frame: frame - 468,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  // Scene 5 QR & Barcode Outro spring + scan beam
  const s5Spring = spring({ frame: frame - 564, fps, config: { damping: 20, stiffness: 92 } });
  const scanBeamProgress = interpolate(frame, [588, 636], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scanBeamOpacity =
    frame >= 588 && frame <= 638 ? Math.sin(scanBeamProgress * Math.PI) * 0.95 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: activeBg,
        color: activeInk,
        fontFamily: FONTS.sans,
        opacity: masterOpacity,
        overflow: 'hidden',
      }}
    >
      {/* AUDIO LAYER — Modern Minimalist Score + Motion Whooshes & Interactive UI SFX */}
      <Audio src={staticFile('sfx/minimal-groove-showcase.mp3')} volume={0.58} />

      {/* Motion ("sound move") transitions */}
      <Sequence from={0} durationInFrames={26}>
        <Audio src={staticFile('sfx/sfx-minimal-whoosh.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={136} durationInFrames={26}>
        <Audio src={staticFile('sfx/sfx-minimal-whoosh.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={272} durationInFrames={26}>
        <Audio src={staticFile('sfx/sfx-minimal-whoosh.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={418} durationInFrames={26}>
        <Audio src={staticFile('sfx/sfx-minimal-whoosh.mp3')} volume={0.52} />
      </Sequence>
      <Sequence from={556} durationInFrames={26}>
        <Audio src={staticFile('sfx/sfx-minimal-whoosh.mp3')} volume={0.58} />
      </Sequence>

      {/* Alchemy shimmer on Celestial Disc & Greek Chalice */}
      <Sequence from={16} durationInFrames={52}>
        <Audio src={staticFile('sfx/sfx-alchemy-shimmer.mp3')} volume={0.42} />
      </Sequence>
      <Sequence from={146} durationInFrames={52}>
        <Audio src={staticFile('sfx/sfx-alchemy-shimmer.mp3')} volume={0.44} />
      </Sequence>

      {/* Crisp UI Tick-Clicks for Capability Badges & Theme Switch */}
      <Sequence from={298} durationInFrames={14}>
        <Audio src={staticFile('sfx/sfx-tick-click.mp3')} volume={0.65} />
      </Sequence>
      <Sequence from={332} durationInFrames={14}>
        <Audio src={staticFile('sfx/sfx-tick-click.mp3')} volume={0.65} />
      </Sequence>
      <Sequence from={366} durationInFrames={14}>
        <Audio src={staticFile('sfx/sfx-tick-click.mp3')} volume={0.65} />
      </Sequence>
      <Sequence from={468} durationInFrames={14}>
        <Audio src={staticFile('sfx/sfx-tick-click.mp3')} volume={0.72} />
      </Sequence>

      {/* Theme Morph Chord Sweep & Final QR Barcode Lock */}
      <Sequence from={468} durationInFrames={42}>
        <Audio src={staticFile('sfx/sfx-theme-morph.mp3')} volume={0.62} />
      </Sequence>
      <Sequence from={578} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-qr-lock.mp3')} volume={0.7} />
      </Sequence>
      <Sequence from={670} durationInFrames={95}>
        <Audio src={staticFile('sfx/sfx-final-resolve.mp3')} volume={0.5} />
      </Sequence>

      {/* ARCHITECTURAL MINIMALIST HAIRLINE GRID OVERLAY */}
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 1 }}>
        <div
          style={{
            position: 'absolute',
            left: 96,
            top: 0,
            bottom: 0,
            width: 1,
            backgroundColor: activeLine,
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: 96,
            top: 0,
            bottom: 0,
            width: 1,
            backgroundColor: activeLine,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 86,
            height: 1,
            backgroundColor: activeLine,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 72,
            height: 1,
            backgroundColor: activeLine,
          }}
        />
      </AbsoluteFill>

      {/* MINIMALIST TOP & BOTTOM CHROME */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          zIndex: 40,
          padding: '32px 120px',
          justifyContent: 'space-between',
          fontFamily: FONTS.mono,
          fontSize: 13,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: activeMuted,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: activeInk, fontWeight: 600 }}>NAK // MINIMALIST RELEASE</span>
          <span style={{ color: activeAccent }}>{chapterText}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>CLINICAL PHARMACY · DIGITAL CRAFT</span>
          <span>PORTFOLIO SHOWCASE · MMXXVI</span>
        </div>
      </AbsoluteFill>

      {/* SCENE 1 (0 - 146f): HERO CHARACTER ART + CELESTIAL ALCHEMY DISC */}
      {frame < 150 && (
        <AbsoluteFill
          style={{
            opacity: s1Opacity,
            padding: '120px 140px',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 10,
          }}
        >
          <div
            style={{
              maxWidth: 760,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              transform: `translateY(${interpolate(s1Spring, [0, 1], [34, 0])}px)`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: FONTS.mono,
                fontSize: 14,
                letterSpacing: '0.24em',
                color: PALETTE.lavender,
              }}
            >
              <span style={{ width: 28, height: 1.5, backgroundColor: PALETTE.lavender }} />
              HERO PORTRAIT &amp; CELESTIAL ALCHEMY
            </div>

            <h1
              style={{
                margin: 0,
                fontFamily: FONTS.serif,
                fontSize: 90,
                fontWeight: 600,
                lineHeight: 0.98,
                letterSpacing: '-0.03em',
                color: PALETTE.inkPrimary,
              }}
            >
              Nur Abdullah{' '}
              <span style={{ fontStyle: 'italic', color: PALETTE.lavender }}>Kholiq</span>
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: 25,
                lineHeight: 1.5,
                color: PALETTE.inkSecondary,
                maxWidth: 640,
              }}
            >
              Minimalist Obsidian aesthetic paired with authentic clinical pharmacist photography
              and glowing orbital alchemy particles.
            </p>

            <div style={{ display: 'flex', gap: 14, marginTop: 8 }}>
              {['REAL PHOTOGRAPHY', 'ORBITAL PARTICLES', '30FPS MOTION'].map((item) => (
                <div
                  key={item}
                  style={{
                    padding: '9px 16px',
                    border: `1px solid ${PALETTE.lineAccent}`,
                    borderRadius: 2,
                    fontFamily: FONTS.mono,
                    fontSize: 12,
                    letterSpacing: '0.14em',
                    color: PALETTE.lavenderSoft,
                    backgroundColor: 'rgba(22, 21, 28, 0.78)',
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              position: 'relative',
              width: 580,
              height: 620,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${interpolate(s1Spring, [0, 1], [0.92, 1])})`,
            }}
          >
            <CelestialAlchemyDisc frame={frame} size={560} />
            <Img
              src={staticFile('media/hero-pharmacist-cutout.webp')}
              style={{
                position: 'absolute',
                width: 450,
                height: 550,
                objectFit: 'contain',
                objectPosition: 'bottom center',
                transform: `translateY(${heroFloatY}px)`,
                filter: 'contrast(1.04) drop-shadow(0 28px 46px rgba(0, 0, 0, 0.72))',
              }}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 2 (136 - 282f): ROTATING GREEK HYGIEIA CHALICE & CODE STREAMS */}
      {frame >= 134 && frame < 286 && (
        <AbsoluteFill style={{ opacity: s2Opacity, zIndex: 10 }}>
          {/* Minimal scrolling code lines in background */}
          <AbsoluteFill
            style={{
              justifyContent: 'space-around',
              padding: '130px 0',
              opacity: 0.17,
              fontFamily: FONTS.mono,
              fontSize: 16,
              letterSpacing: '0.08em',
              color: PALETTE.lavenderSoft,
              whiteSpace: 'nowrap',
            }}
          >
            {CODE_LINES.map((line, i) => {
              const dir = i % 2 === 0 ? -1 : 1;
              const drift = ((frame - 134) * 2.4 * dir) % 360;
              return (
                <div key={i} style={{ transform: `translateX(${drift}px)` }}>
                  {`${line}   ·   ${line}`}
                </div>
              );
            })}
          </AbsoluteFill>

          <AbsoluteFill
            style={{
              padding: '110px 140px',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{
                transform: `scale(${interpolate(s2Spring, [0, 1], [0.9, 1])})`,
              }}
            >
              <GreekHygieiaVector frame={frame} size={520} />
            </div>

            <div
              style={{
                maxWidth: 740,
                display: 'flex',
                flexDirection: 'column',
                gap: 22,
                transform: `translateX(${interpolate(s2Spring, [0, 1], [36, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  letterSpacing: '0.24em',
                  color: PALETTE.lavender,
                }}
              >
                02 // CLASSICAL SYMBOLISM + STREET MOTIF
              </div>
              <h2
                style={{
                  margin: 0,
                  fontFamily: FONTS.serif,
                  fontSize: 74,
                  fontWeight: 600,
                  lineHeight: 1.04,
                  letterSpacing: '-0.025em',
                }}
              >
                Rotating Bowl of{' '}
                <span style={{ color: PALETTE.lavender, fontStyle: 'italic' }}>Hygieia</span>
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: 23,
                  lineHeight: 1.55,
                  color: PALETTE.inkSecondary,
                }}
              >
                Ancient Greek meander ring, coiled serpent kylix, graffiti paint drips, and live
                apothecary code streams rendered purely in crisp vector SVG.
              </p>
              <div
                style={{
                  marginTop: 4,
                  padding: '14px 20px',
                  borderLeft: `3px solid ${PALETTE.lavender}`,
                  backgroundColor: 'rgba(22, 21, 28, 0.85)',
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  color: PALETTE.lavenderSoft,
                }}
              >
                {`<GreekSerpentChalice rotation="continuous" motif="graffiti-minimal" />`}
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* SCENE 3 (272 - 428f): INTERACTIVE CAPABILITY BADGES + A4 EXECUTIVE CV */}
      {frame >= 270 && frame < 432 && (
        <AbsoluteFill
          style={{
            opacity: s3Opacity,
            padding: '115px 140px',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 56,
            zIndex: 10,
          }}
        >
          {/* Left: Interactive 2x2 Capability Grid + Spotlight */}
          <div
            style={{
              flex: 1.25,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
              transform: `translateY(${interpolate(s3Spring, [0, 1], [30, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                letterSpacing: '0.22em',
                color: PALETTE.lavender,
              }}
            >
              03 // INTERACTIVE CAPABILITY MICRO-ANIMATIONS
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 16,
              }}
            >
              {CAPABILITY_CARDS.map((card, idx) => {
                const isActive = idx === activeCardIndex;
                return (
                  <div
                    key={card.code}
                    style={{
                      padding: '22px 24px',
                      borderRadius: 2,
                      border: `1px solid ${isActive ? PALETTE.lavender : PALETTE.lineSubtle}`,
                      backgroundColor: isActive ? '#1D192B' : '#14131A',
                      transform: `translateY(${isActive ? -4 : 0}px)`,
                      boxShadow: isActive ? '0 16px 36px rgba(109, 78, 166, 0.25)' : 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontFamily: FONTS.mono,
                        fontSize: 12,
                        color: PALETTE.lavender,
                      }}
                    >
                      <span>{card.code}</span>
                      <span>{isActive ? 'ACTIVE ●' : 'READY'}</span>
                    </div>
                    <div
                      style={{
                        fontFamily: FONTS.serif,
                        fontSize: 27,
                        fontWeight: 600,
                        color: PALETTE.inkPrimary,
                      }}
                    >
                      {card.title}
                    </div>
                    <div style={{ fontSize: 14, color: PALETTE.inkMuted }}>{card.sub}</div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
                      {card.badges.map((b, bIdx) => (
                        <span
                          key={b}
                          style={{
                            padding: '6px 11px',
                            borderRadius: 2,
                            fontFamily: FONTS.mono,
                            fontSize: 11,
                            letterSpacing: '0.08em',
                            border: `1px solid ${
                              isActive && bIdx === 0 ? PALETTE.lavender : PALETTE.lineSubtle
                            }`,
                            backgroundColor:
                              isActive && bIdx === 0 ? PALETTE.purple : 'rgba(255,255,255,0.03)',
                            color: PALETTE.inkPrimary,
                          }}
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Spotlight Bar */}
            <div
              style={{
                padding: '14px 20px',
                borderRadius: 2,
                border: `1px solid ${PALETTE.lineAccent}`,
                backgroundColor: '#161420',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: FONTS.mono,
                fontSize: 13,
                color: PALETTE.lavenderSoft,
              }}
            >
              <span>SPOTLIGHT // {activeCard.spotlight}</span>
              <span style={{ color: PALETTE.lavender }}>ID · EN</span>
            </div>
          </div>

          {/* Right: Clean Architectural A4 Executive CV Card */}
          <div
            style={{
              flex: 0.78,
              backgroundColor: PALETTE.alabaster,
              color: '#14121A',
              borderRadius: 2,
              padding: '34px 36px',
              boxShadow: '0 28px 64px rgba(0, 0, 0, 0.55)',
              borderTop: `6px solid ${PALETTE.purple}`,
              transform: `translateX(${interpolate(s3Spring, [0, 1], [44, 0])}px)`,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div
                  style={{
                    width: 68,
                    height: 82,
                    borderRadius: 2,
                    overflow: 'hidden',
                    border: `1px solid ${PALETTE.purple}`,
                    flexShrink: 0,
                  }}
                >
                  <Img
                    src={staticFile('media/formal-real.webp')}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 15%',
                    }}
                  />
                </div>
                <div>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 11,
                      letterSpacing: '0.18em',
                      color: PALETTE.purple,
                      fontWeight: 600,
                      display: 'block',
                      marginBottom: 4,
                    }}
                  >
                    CURRICULUM VITAE · A4 PDF
                  </span>
                  <div
                    style={{
                      fontFamily: FONTS.serif,
                      fontSize: 30,
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      lineHeight: 1.05,
                    }}
                  >
                    Nur Abdullah Kholiq
                  </div>
                </div>
              </div>
              <span
                style={{
                  padding: '4px 10px',
                  backgroundColor: PALETTE.purple,
                  color: '#FFFFFF',
                  fontFamily: FONTS.mono,
                  fontSize: 11,
                  borderRadius: 2,
                  alignSelf: 'flex-start',
                }}
              >
                FIXED EXPORT
              </span>
            </div>
            <div style={{ fontSize: 14, color: '#4E4761', lineHeight: 1.5 }}>
              Bachelor of Pharmacy (S.Farm.) · Clinical Care, Digital Health Web Apps &amp; Live
              Hosting
            </div>
            <div style={{ height: 1, backgroundColor: 'rgba(20, 18, 26, 0.14)' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                ['EXPERIENCE', 'Apotek LakuFarma · Winfield BSD'],
                ['PROJECTS', 'Ruang Obat · TENSI CARE · Kalarma'],
                ['CREDENTIALS', 'STIKes WDH · BPOM / PIO Ready'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    fontFamily: FONTS.mono,
                  }}
                >
                  <span style={{ color: PALETTE.purple, fontWeight: 600 }}>{k}</span>
                  <span style={{ color: '#221E2D' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 4 (418 - 566f): OBSIDIAN DARK <-> ALABASTER LIGHT THEME SWITCHER */}
      {frame >= 418 && frame < 568 && (
        <AbsoluteFill
          style={{
            opacity: s4Opacity,
            padding: '120px 140px',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 42,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 14,
              letterSpacing: '0.24em',
              color: activeAccent,
            }}
          >
            04 // ADAPTIVE DUAL THEME ENGINE
          </div>

          {/* Interactive Topbar Theme Toggle Mockup */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              padding: '18px 28px',
              borderRadius: 2,
              border: `1px solid ${activeLine}`,
              backgroundColor: interpolateColors(themeMorph, [0, 1], ['#16151C', '#FFFFFF']),
              boxShadow: '0 22px 54px rgba(0,0,0,0.22)',
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: '0.14em',
                color: themeMorph < 0.5 ? PALETTE.lavender : activeMuted,
                fontWeight: 600,
              }}
            >
              ☾ OBSIDIAN DARK
            </span>

            {/* Switch Track */}
            <div
              style={{
                width: 84,
                height: 36,
                borderRadius: 2,
                padding: 4,
                border: `1px solid ${activeAccent}`,
                backgroundColor: interpolateColors(themeMorph, [0, 1], ['#0C0C10', '#ECE9F5']),
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 26,
                  borderRadius: 2,
                  backgroundColor: activeAccent,
                  transform: `translateX(${interpolate(togglePressed, [0, 1], [0, 40])}px)`,
                }}
              />
            </div>

            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: '0.14em',
                color: themeMorph >= 0.5 ? '#6D4EA6' : activeMuted,
                fontWeight: 600,
              }}
            >
              ☀ ALABASTER LIGHT
            </span>
          </div>

          <h2
            style={{
              margin: 0,
              fontFamily: FONTS.serif,
              fontSize: 72,
              fontWeight: 600,
              letterSpacing: '-0.025em',
              textAlign: 'center',
              color: activeInk,
            }}
          >
            {themeMorph < 0.5 ? 'Obsidian Contrast' : 'Alabaster Clarity'}
          </h2>

          {/* Live Token + Real Photo Preview Strip */}
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '8px 18px 8px 8px',
                border: `1px solid ${activeLine}`,
                borderRadius: 2,
                backgroundColor: interpolateColors(themeMorph, [0, 1], ['#16151C', '#FFFFFF']),
              }}
            >
              <Img
                src={staticFile('media/studio-real.webp')}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 2,
                  objectFit: 'cover',
                  objectPosition: 'center 20%',
                }}
              />
              <span style={{ fontFamily: FONTS.mono, fontSize: 12, color: activeInk, fontWeight: 600 }}>
                NUR ABDULLAH
              </span>
            </div>
            {[
              ['SURFACE', themeMorph < 0.5 ? '#0C0C10' : '#F0EFEA'],
              ['INK PRIMARY', themeMorph < 0.5 ? '#F0EFEA' : '#14121A'],
              ['ACCENT TOKEN', themeMorph < 0.5 ? '#B39AE3' : '#6D4EA6'],
            ].map(([token, hex]) => (
              <div
                key={token}
                style={{
                  padding: '16px 26px',
                  border: `1px solid ${activeLine}`,
                  borderRadius: 2,
                  backgroundColor: interpolateColors(themeMorph, [0, 1], ['#16151C', '#FFFFFF']),
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                }}
              >
                <span
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 2,
                    backgroundColor: hex,
                    border: `1px solid ${activeLine}`,
                  }}
                />
                <span style={{ color: activeMuted }}>{token}</span>
                <span style={{ color: activeInk, fontWeight: 600 }}>{hex}</span>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* SCENE 5 (556 - 780f): PROFESSIONAL SCANNABLE QR CODE & BARCODE OUTRO SLATE */}
      {frame >= 554 && (
        <AbsoluteFill
          style={{
            opacity: s5Opacity,
            padding: '108px 140px',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 72,
            zIndex: 10,
          }}
        >
          {/* Left: Precision QR Frame + Optical Scan Glint */}
          <div
            style={{
              position: 'relative',
              padding: 34,
              backgroundColor: '#14131B',
              border: `1px solid ${PALETTE.lineAccent}`,
              borderRadius: 2,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
              transform: `scale(${interpolate(s5Spring, [0, 1], [0.9, 1])})`,
              boxShadow: '0 32px 72px rgba(0, 0, 0, 0.72)',
            }}
          >
            {/* Architectural Corner Brackets */}
            {[
              { top: -1, left: -1, borderTop: '3px solid', borderLeft: '3px solid' },
              { top: -1, right: -1, borderTop: '3px solid', borderRight: '3px solid' },
              { bottom: -1, left: -1, borderBottom: '3px solid', borderLeft: '3px solid' },
              { bottom: -1, right: -1, borderBottom: '3px solid', borderRight: '3px solid' },
            ].map((corner, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: 24,
                  height: 24,
                  borderColor: PALETTE.lavender,
                  ...corner,
                }}
              />
            ))}

            <div
              style={{
                position: 'relative',
                padding: 16,
                backgroundColor: '#F5F4F0',
                borderRadius: 2,
                overflow: 'hidden',
              }}
            >
              <Img
                src={staticFile('media/qr-outro.png')}
                style={{
                  width: 310,
                  height: 310,
                  display: 'block',
                  imageRendering: 'crisp-edges',
                }}
              />

              {/* Single clean optical scan pass */}
              {scanBeamOpacity > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    top: `${scanBeamProgress * 100}%`,
                    height: 4,
                    opacity: scanBeamOpacity,
                    background: `linear-gradient(90deg, transparent, ${PALETTE.purple}, ${PALETTE.lavenderSoft}, ${PALETTE.purple}, transparent)`,
                    boxShadow: `0 0 18px 4px ${PALETTE.lavender}`,
                  }}
                />
              )}
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                letterSpacing: '0.22em',
                color: PALETTE.lavender,
                fontWeight: 600,
              }}
            >
              SCAN QR · DIRECT ACCESS
            </div>
          </div>

          {/* Right: Minimalist Executive Outro Lockup & Vector Barcode */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
              transform: `translateY(${interpolate(s5Spring, [0, 1], [28, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                letterSpacing: '0.24em',
                color: PALETTE.lavender,
              }}
            >
              05 // PORTFOLIO &amp; CV SHORTCUT
            </div>

            <h2
              style={{
                margin: 0,
                fontFamily: FONTS.serif,
                fontSize: 78,
                fontWeight: 600,
                lineHeight: 0.98,
                letterSpacing: '-0.03em',
                color: PALETTE.inkPrimary,
              }}
            >
              Scan to Explore{' '}
              <span style={{ fontStyle: 'italic', color: PALETTE.lavender }}>Everything</span>
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: 22,
                lineHeight: 1.55,
                color: PALETTE.inkSecondary,
                maxWidth: 740,
              }}
            >
              Arahkan kamera ponsel ke QR code di samping untuk membuka portofolio interaktif,
              proyek aplikasi kesehatan, dan unduhan CV A4 profesional.
            </p>

            {/* Minimalist Vector Barcode Strip + Serial */}
            <div
              style={{
                marginTop: 4,
                padding: '18px 26px',
                border: `1px solid ${PALETTE.lineSubtle}`,
                borderRadius: 2,
                backgroundColor: '#121118',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                maxWidth: 820,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: 44,
                  gap: 3,
                }}
              >
                {[...BARCODE_WEIGHTS, ...BARCODE_WEIGHTS.slice(0, 22)].map((w, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: w * 3.4,
                      height: idx % 7 === 0 ? 44 : 34,
                      backgroundColor: idx % 9 === 0 ? PALETTE.lavender : PALETTE.alabaster,
                      opacity: idx % 2 === 0 ? 0.92 : 0.65,
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 24,
                  whiteSpace: 'nowrap',
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  letterSpacing: '0.12em',
                  color: PALETTE.inkMuted,
                }}
              >
                <span>ID // NAK-2026-RX-WEB</span>
                <span style={{ color: PALETTE.lavenderSoft }}>
                  ais-pre-3ocw4ez4enurdez63kypkd-74888050060.asia-east1.run.app
                </span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                fontFamily: FONTS.mono,
                fontSize: 14,
                letterSpacing: '0.12em',
                color: PALETTE.inkSecondary,
                marginTop: 4,
              }}
            >
              <span>snowypalter@gmail.com</span>
              <span style={{ color: PALETTE.lavender }}>•</span>
              <span>+62 851-8977-0827</span>
              <span style={{ color: PALETTE.lavender }}>•</span>
              <span>TANGERANG SELATAN</span>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
