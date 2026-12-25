import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  AnamorphicFlare,
  AnamorphicLetterbox,
  CelestialOrbitalHalo,
  CinemaHUD,
  FilmGradeOverlay,
  KineticLine,
  LightLeakFlash,
} from '../components/FilmEffects';
import { FONTS, PALETTE } from '../theme';

const OPENING_PILLARS = [
  {
    num: '01',
    tag: 'CLINICAL PHARMACY',
    title: 'Precision & Patient Care',
    meta: 'STIKes WDH · Apotek LakuFarma · PIO & Compounding',
    img: 'media/apothecary-editorial.webp',
  },
  {
    num: '02',
    tag: 'HEALTH WEB APPS',
    title: 'Interactive Digital Tools',
    meta: 'Ruang Obat · TENSI CARE · Kalarma Village',
    img: 'media/project-ruang-obat.webp',
  },
  {
    num: '03',
    tag: 'CREATIVE & LIVE HOST',
    title: 'Visual Storytelling',
    meta: 'Winfield BSD · Canva & CapCut · @breatodox_',
    img: 'media/repo-collage.webp',
  },
];

export const PortfolioOpening: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const chapterLabel =
    frame < 55
      ? 'OPENING // FILM LEADER'
      : frame < 185
      ? 'ACT I // IDENTITY REVEAL'
      : frame < 335
      ? 'ACT II // THREE CORE PILLARS'
      : 'OPENING SLATE // MMXXVI';

  const masterFade = interpolate(
    frame,
    [durationInFrames - 22, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Beat 1 (0 - 55): Film Leader
  const leaderOpacity = interpolate(frame, [0, 10, 44, 55], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const countdownNum = frame < 18 ? '03' : frame < 36 ? '02' : '01';

  // Beat 2 (55 - 185): Hero Title & Untouched Transparent Portrait Cutout
  const heroZoom = interpolate(frame, [55, 185], [1.08, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const heroBlur = interpolate(frame, [55, 80], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const heroOpacity = interpolate(frame, [55, 70, 172, 185], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Beat 3 (185 - 335): Three Pillars Rapid Cut (50 frames each)
  const pillarIdx = Math.min(2, Math.max(0, Math.floor((frame - 185) / 50)));
  const pillarLocalFrame = (frame - 185) % 50;
  const activePillar = OPENING_PILLARS[pillarIdx];
  const pillarOpacity = interpolate(
    frame,
    [185, 198, 322, 335],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const pillarScale = interpolate(pillarLocalFrame, [0, 50], [1.09, 1.02], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Beat 4 (335 - 450): Final Opening Emblem Card
  const endCardSpring = spring({
    frame: frame - 335,
    fps,
    config: { damping: 18, stiffness: 95 },
  });
  const endOpacity = interpolate(frame, [335, 355], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.bgBase,
        fontFamily: FONTS.sans,
        color: PALETTE.inkPrimary,
        opacity: masterFade,
        overflow: 'hidden',
      }}
    >
      {/* AUDIO LAYER: Score + Frame-Synced Sound Effects */}
      <Audio src={staticFile('sfx/cinema-drone-opening.mp3')} volume={0.62} />
      <Sequence from={0} durationInFrames={70}>
        <Audio src={staticFile('sfx/sfx-film-reel.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={52} durationInFrames={80}>
        <Audio src={staticFile('sfx/sfx-boom-drop.mp3')} volume={0.78} />
      </Sequence>
      <Sequence from={54} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.52} />
      </Sequence>
      <Sequence from={184} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.5} />
      </Sequence>
      <Sequence from={190} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.45} />
      </Sequence>
      <Sequence from={235} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.45} />
      </Sequence>
      <Sequence from={285} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.45} />
      </Sequence>
      <Sequence from={334} durationInFrames={100}>
        <Audio src={staticFile('sfx/sfx-final-resolve.mp3')} volume={0.72} />
      </Sequence>

      {/* BEAT 1: 35MM FILM LEADER & CELESTIAL HALO (0 - 55f) */}
      {frame < 58 && (
        <AbsoluteFill
          style={{
            opacity: leaderOpacity,
            alignItems: 'center',
            justifyContent: 'center',
            background:
              'radial-gradient(circle at 50% 50%, #1D182A 0%, #09090D 75%)',
          }}
        >
          <CelestialOrbitalHalo size={580} opacity={0.34} />
          <div
            style={{
              position: 'absolute',
              width: 340,
              height: 340,
              borderRadius: '50%',
              border: '1px solid rgba(179, 154, 227, 0.42)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: 12,
              backgroundColor: 'rgba(12, 12, 16, 0.65)',
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                letterSpacing: '0.28em',
                color: PALETTE.lavender,
              }}
            >
              PORTFOLIO OPENING REEL
            </div>
            <div
              style={{
                fontFamily: FONTS.serif,
                fontSize: 98,
                fontWeight: 600,
                fontStyle: 'italic',
                lineHeight: 1,
                letterSpacing: '-0.04em',
                color: PALETTE.inkPrimary,
              }}
            >
              {countdownNum}
            </div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 12,
                letterSpacing: '0.22em',
                color: PALETTE.inkMuted,
              }}
            >
              PURPLE OBSIDIAN // 2026
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* BEAT 2: REAL UNTOUCHED PHARMACIST CUTOUT & IDENTITY REVEAL (55 - 185f) */}
      {frame >= 55 && frame < 190 && (
        <AbsoluteFill style={{ opacity: heroOpacity }}>
          <AbsoluteFill
            style={{
              transform: `scale(${heroZoom})`,
              filter: `blur(${heroBlur + 12}px) contrast(1.08) saturate(0.75) brightness(0.24)`,
            }}
          >
            <Img
              src={staticFile('media/apothecary-editorial.webp')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center',
              }}
            />
          </AbsoluteFill>

          <AbsoluteFill
            style={{
              background:
                'linear-gradient(96deg, rgba(12, 12, 16, 0.96) 0%, rgba(16, 15, 22, 0.84) 55%, rgba(28, 22, 42, 0.62) 100%)',
            }}
          />

          <CelestialOrbitalHalo
            size={480}
            opacity={0.18}
            style={{ position: 'absolute', left: -120, top: 80 }}
          />

          {/* Left Editorial Title Block */}
          <div
            style={{
              position: 'absolute',
              left: 112,
              top: 0,
              bottom: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              maxWidth: 900,
              gap: 22,
            }}
          >
            <KineticLine delay={60}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 14,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.24em',
                  color: PALETTE.lavender,
                  textTransform: 'uppercase',
                }}
              >
                <span
                  style={{
                    width: 40,
                    height: 1.5,
                    backgroundColor: PALETTE.lavender,
                  }}
                />
                CLINICAL RIGOR MEETS DIGITAL CRAFT
              </div>
            </KineticLine>

            <KineticLine delay={68}>
              <h1
                style={{
                  margin: 0,
                  fontFamily: FONTS.serif,
                  fontSize: 96,
                  fontWeight: 600,
                  lineHeight: 0.95,
                  letterSpacing: '-0.03em',
                  color: PALETTE.inkPrimary,
                }}
              >
                Nur Abdullah
                <br />
                <span style={{ color: PALETTE.lavender, fontStyle: 'italic' }}>
                  Kholiq
                </span>
              </h1>
            </KineticLine>

            <KineticLine delay={78}>
              <p
                style={{
                  margin: 0,
                  fontSize: 27,
                  fontWeight: 500,
                  color: PALETTE.inkSecondary,
                  letterSpacing: '-0.01em',
                }}
              >
                S1 Clinical Pharmacy · Web App Builder · Live Host
              </p>
            </KineticLine>
          </div>

          {/* Right Celestial Disc & Real Transparent Pharmacist Cutout */}
          <div
            style={{
              position: 'absolute',
              right: 110,
              top: 130,
              bottom: 110,
              width: 600,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              filter: `blur(${heroBlur * 0.4}px)`,
            }}
          >
            {/* Radiant Obsidian-Purple Celestial Halo Disc */}
            <div
              style={{
                position: 'absolute',
                top: 40,
                width: 470,
                height: 470,
                borderRadius: '50%',
                background:
                  'radial-gradient(circle at 50% 45%, rgba(179, 154, 227, 0.34) 0%, rgba(109, 78, 166, 0.22) 48%, rgba(12, 12, 16, 0.92) 84%)',
                border: '1px solid rgba(179, 154, 227, 0.42)',
                boxShadow: '0 0 90px rgba(109, 78, 166, 0.42)',
              }}
            />
            <CelestialOrbitalHalo
              size={540}
              opacity={0.42}
              style={{ position: 'absolute', top: 5 }}
            />
            <Img
              src={staticFile('media/hero-pharmacist-cutout.webp')}
              style={{
                position: 'relative',
                zIndex: 5,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'bottom center',
                transform: `scale(${heroZoom})`,
                filter: 'drop-shadow(0 28px 46px rgba(0, 0, 0, 0.72))',
              }}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* BEAT 3: THREE CORE PILLARS RAPID MONTAGE (185 - 335f) */}
      {frame >= 185 && frame < 340 && (
        <AbsoluteFill style={{ opacity: pillarOpacity }}>
          <AbsoluteFill
            style={{
              transform: `scale(${pillarScale})`,
              filter: 'contrast(1.12) saturate(0.92) brightness(0.45)',
            }}
          >
            <Img
              src={staticFile(activePillar.img)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>

          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(109, 78, 166, 0.26) 0%, rgba(12, 12, 16, 0.92) 100%)',
            }}
          />

          <AbsoluteFill
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 140px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  letterSpacing: '0.28em',
                  color: PALETTE.lavender,
                }}
              >
                {`${activePillar.num} // ${activePillar.tag}`}
              </div>
              <div
                style={{
                  fontFamily: FONTS.serif,
                  fontSize: 80,
                  fontWeight: 600,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.04,
                  color: PALETTE.inkPrimary,
                  textShadow: '0 12px 36px rgba(0, 0, 0, 0.75)',
                }}
              >
                {activePillar.title}
              </div>
              <div
                style={{
                  marginTop: 6,
                  padding: '10px 24px',
                  border: `1px solid ${PALETTE.lineAccent}`,
                  backgroundColor: 'rgba(18, 17, 24, 0.85)',
                  borderRadius: 2,
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.12em',
                  color: PALETTE.lavenderSoft,
                }}
              >
                {activePillar.meta}
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* BEAT 4: OFFICIAL OPENING END SLATE WITH REAL FORMAL PORTRAIT (335 - 450f) */}
      {frame >= 335 && (
        <AbsoluteFill
          style={{
            opacity: endOpacity,
            alignItems: 'center',
            justifyContent: 'center',
            background:
              'radial-gradient(circle at 50% 45%, #201A30 0%, #0C0C10 80%)',
          }}
        >
          <CelestialOrbitalHalo
            size={640}
            opacity={0.26}
            style={{ position: 'absolute' }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
              transform: `scale(${interpolate(endCardSpring, [0, 1], [0.92, 1])})`,
            }}
          >
            <div
              style={{
                width: 124,
                height: 124,
                borderRadius: '50%',
                overflow: 'hidden',
                border: `2px solid ${PALETTE.lavender}`,
                backgroundColor: PALETTE.bgElevated,
                boxShadow: '0 20px 56px rgba(109, 78, 166, 0.45)',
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

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: '0.32em',
                color: PALETTE.lavender,
                textTransform: 'uppercase',
              }}
            >
              OFFICIAL PORTFOLIO OPENING
            </div>

            <div
              style={{
                fontFamily: FONTS.serif,
                fontSize: 68,
                fontWeight: 600,
                letterSpacing: '-0.025em',
                color: PALETTE.inkPrimary,
                textAlign: 'center',
              }}
            >
              Nur Abdullah Kholiq
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: '0.14em',
                color: PALETTE.inkSecondary,
              }}
            >
              <span>CLINICAL PHARMACY</span>
              <span style={{ color: PALETTE.lavender }}>•</span>
              <span>HEALTH WEB APPS</span>
              <span style={{ color: PALETTE.lavender }}>•</span>
              <span>LIVE HOST</span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* OPTICAL LENS FLARES & LIGHT LEAKS */}
      <LightLeakFlash triggerFrame={52} duration={22} />
      <AnamorphicFlare triggerFrame={56} duration={34} yPercent={42} />
      <LightLeakFlash triggerFrame={182} duration={18} />
      <AnamorphicFlare triggerFrame={234} duration={24} yPercent={54} />
      <AnamorphicFlare triggerFrame={284} duration={24} yPercent={46} />
      <LightLeakFlash triggerFrame={332} duration={24} />
      <AnamorphicFlare
        triggerFrame={338}
        duration={40}
        yPercent={50}
        color="rgba(179, 154, 227, 0.78)"
      />

      {/* MOVIE COLOR GRADE + LETTERBOX + DIRECTOR HUD */}
      <FilmGradeOverlay grainOpacity={0.075} auraIntensity={0.22} />
      <AnamorphicLetterbox barHeight={106} fadeInFrames={20} />
      <CinemaHUD
        chapterLabel={chapterLabel}
        reelLabel="OPENING REEL // PURPLE OBSIDIAN"
      />
    </AbsoluteFill>
  );
};
