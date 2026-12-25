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

const WEB_APPS = [
  {
    kicker: 'WEB APP · CLINICAL PHARMACY',
    title: 'Ruang Obat (Kalarma Obat)',
    desc: '6-point official medication label checker, 3D packaging studio & DAGUSIBU quizzes.',
    badge: 'BPOM · KEMENKES',
    artwork: 'media/apothecary-editorial.webp',
    screenshot: 'media/project-ruang-obat.webp',
  },
  {
    kicker: 'WEB APP · HYPERTENSION CARE',
    title: 'TENSI CARE',
    desc: '6 hypertension modules, guides to 6+ antihypertensive drug classes & blood pressure tracker.',
    badge: 'PERHI · WHO · BPOM',
    artwork: 'media/apothecary-editorial.webp',
    screenshot: 'media/project-tensi-care.webp',
  },
  {
    kicker: 'WEB GAME · COZY FANTASY RPG',
    title: 'Kalarma Village',
    desc: 'Cozy fantasy apothecary village adventure with character selection, XP & ambient audio.',
    badge: 'INTERACTIVE WEB RPG',
    artwork: 'media/apothecary-editorial.webp',
    screenshot: 'media/project-kalarma.webp',
  },
];

const CREATIVE_PROOFS = [
  {
    label: 'APOTEK LAKUFARMA · IG',
    metric: '99+ Educational Posts',
    img: 'media/laku-instagram-proof.png',
  },
  {
    label: 'APOTEK LAKUFARMA · TIKTOK',
    metric: '5.2K+ Video Likes',
    img: 'media/laku-tiktok-proof.png',
  },
  {
    label: 'SASTRA MEDIS · @BREATODOX_',
    metric: '31 Visual Works',
    img: 'media/personal-instagram-creative-proof.jpg',
  },
  {
    label: 'DESIGN & PHOTOGRAPHY ARCHIVE',
    metric: 'Winfield Live Host · 3 Marketplaces',
    img: 'media/repo-collage.webp',
  },
];

export const PortfolioFilmShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const chapterLabel =
    frame < 165
      ? 'ACT I // PROLOGUE'
      : frame < 345
      ? 'ACT II // CLINICAL PHARMACY'
      : frame < 585
      ? 'ACT III // HEALTH WEB APPS'
      : frame < 780
      ? 'ACT IV // CREATIVE & LIVE HOST'
      : 'ACT V // CREDITS & CONTACT';

  const masterFade = interpolate(
    frame,
    [durationInFrames - 28, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ACT I (0 - 165f): PROLOGUE & HERO TITLE
  const act1Opacity = interpolate(frame, [0, 18, 152, 165], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act1Zoom = interpolate(frame, [0, 165], [1.08, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act1Blur = interpolate(frame, [0, 28], [10, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ACT II (165 - 345f): THE PHARMACIST
  const act2Opacity = interpolate(frame, [165, 180, 332, 345], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act2Spring = spring({
    frame: frame - 168,
    fps,
    config: { damping: 20, stiffness: 100 },
  });
  const act2PortraitDrift = interpolate(frame, [165, 345], [1.07, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ACT III (345 - 585f): HEALTH WEB APPS (80 frames each)
  const act3Opacity = interpolate(frame, [345, 358, 572, 585], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const appIdx = Math.min(2, Math.max(0, Math.floor((frame - 345) / 80)));
  const appLocal = (frame - 345) % 80;
  const activeApp = WEB_APPS[appIdx];
  const appCardSpring = spring({
    frame: appLocal,
    fps,
    config: { damping: 18, stiffness: 110 },
  });

  // ACT IV (585 - 780f): CREATIVE STUDIO & LIVE HOST
  const act4Opacity = interpolate(frame, [585, 598, 765, 780], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const proofIdx = Math.min(3, Math.max(0, Math.floor((frame - 585) / 48)));
  const proofLocal = (frame - 585) % 48;
  const activeProof = CREATIVE_PROOFS[proofIdx];
  const proofScale = interpolate(proofLocal, [0, 48], [1.07, 1.01], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ACT V (780 - 960f): END CREDITS & CONTACT SLATE
  const act5Opacity = interpolate(frame, [780, 804], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const act5Spring = spring({
    frame: frame - 785,
    fps,
    config: { damping: 20, stiffness: 90 },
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
      {/* AUDIO LAYER */}
      <Audio src={staticFile('sfx/cinema-score-film.mp3')} volume={0.58} />
      <Sequence from={0} durationInFrames={70}>
        <Audio src={staticFile('sfx/sfx-film-reel.mp3')} volume={0.5} />
      </Sequence>
      <Sequence from={26} durationInFrames={80}>
        <Audio src={staticFile('sfx/sfx-boom-drop.mp3')} volume={0.78} />
      </Sequence>
      <Sequence from={162} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={342} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.58} />
      </Sequence>
      <Sequence from={352} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.5} />
      </Sequence>
      <Sequence from={426} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.5} />
      </Sequence>
      <Sequence from={506} durationInFrames={30}>
        <Audio src={staticFile('sfx/sfx-ui-chime.mp3')} volume={0.5} />
      </Sequence>
      <Sequence from={582} durationInFrames={36}>
        <Audio src={staticFile('sfx/sfx-whoosh-cinematic.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={592} durationInFrames={20}>
        <Audio src={staticFile('sfx/sfx-camera-shutter.mp3')} volume={0.58} />
      </Sequence>
      <Sequence from={634} durationInFrames={20}>
        <Audio src={staticFile('sfx/sfx-camera-shutter.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={682} durationInFrames={20}>
        <Audio src={staticFile('sfx/sfx-camera-shutter.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={730} durationInFrames={20}>
        <Audio src={staticFile('sfx/sfx-camera-shutter.mp3')} volume={0.55} />
      </Sequence>
      <Sequence from={778} durationInFrames={110}>
        <Audio src={staticFile('sfx/sfx-final-resolve.mp3')} volume={0.74} />
      </Sequence>

      {/* ACT I (0 - 165f): PROLOGUE & HERO TITLE */}
      {frame < 170 && (
        <AbsoluteFill style={{ opacity: act1Opacity }}>
          <AbsoluteFill
            style={{
              transform: `scale(${act1Zoom})`,
              filter: `blur(${act1Blur + 12}px) contrast(1.08) saturate(0.72) brightness(0.24)`,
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
                'linear-gradient(96deg, rgba(12, 12, 16, 0.96) 0%, rgba(16, 15, 22, 0.84) 54%, rgba(28, 22, 42, 0.58) 100%)',
            }}
          />
          <CelestialOrbitalHalo
            size={480}
            opacity={0.18}
            style={{ position: 'absolute', left: -110, top: 80 }}
          />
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
              gap: 20,
            }}
          >
            <KineticLine delay={16}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.26em',
                  color: PALETTE.lavender,
                }}
              >
                A PORTFOLIO SHOWREEL · TANGERANG, INDONESIA
              </div>
            </KineticLine>
            <KineticLine delay={26}>
              <h1
                style={{
                  margin: 0,
                  fontFamily: FONTS.serif,
                  fontSize: 96,
                  fontWeight: 600,
                  lineHeight: 0.95,
                  letterSpacing: '-0.03em',
                }}
              >
                Nur Abdullah
                <br />
                <span style={{ color: PALETTE.lavender, fontStyle: 'italic' }}>
                  Kholiq
                </span>
              </h1>
            </KineticLine>
            <KineticLine delay={38}>
              <p
                style={{
                  margin: 0,
                  fontSize: 26,
                  color: PALETTE.inkSecondary,
                  maxWidth: 700,
                  lineHeight: 1.45,
                }}
              >
                Clinical precision meets digital product craft — bridging
                pharmacy practice, interactive health web apps, and live
                broadcast.
              </p>
            </KineticLine>
          </div>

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
              filter: `blur(${act1Blur * 0.4}px)`,
            }}
          >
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
                transform: `scale(${act1Zoom})`,
                filter: 'drop-shadow(0 28px 46px rgba(0, 0, 0, 0.72))',
              }}
            />
          </div>
        </AbsoluteFill>
      )}

      {/* ACT II (165 - 345f): THE PHARMACIST (REAL FORMAL PORTRAIT) */}
      {frame >= 165 && frame < 350 && (
        <AbsoluteFill
          style={{
            opacity: act2Opacity,
            background:
              'linear-gradient(135deg, #0D0C12 0%, #191526 55%, #0C0C10 100%)',
            padding: '130px 110px',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 64,
          }}
        >
          <div
            style={{
              flex: 1.15,
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
            }}
          >
            <KineticLine delay={172}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.24em',
                  color: PALETTE.lavender,
                }}
              >
                01 // CLINICAL PHARMACY &amp; LEADERSHIP
              </div>
            </KineticLine>
            <KineticLine delay={180}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: FONTS.serif,
                  fontSize: 66,
                  fontWeight: 600,
                  lineHeight: 1.04,
                  letterSpacing: '-0.025em',
                }}
              >
                Farmasis Klinis.
                <br />
                <span style={{ color: PALETTE.lavender, fontStyle: 'italic' }}>
                  Ketelitian &amp; PIO.
                </span>
              </h2>
            </KineticLine>
            <KineticLine delay={190}>
              <p
                style={{
                  margin: 0,
                  fontSize: 22,
                  color: PALETTE.inkSecondary,
                  lineHeight: 1.55,
                  maxWidth: 680,
                }}
              >
                Final-year S1 Clinical &amp; Community Pharmacy student at
                STIKes Widya Dharma Husada (Class President) with hands-on
                dispensing, compounding, and patient counseling experience.
              </p>
            </KineticLine>
            <KineticLine delay={200}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 16,
                  marginTop: 8,
                }}
              >
                {[
                  ['STIKes WDH', 'S1 Farmasi Klinis (2023—2027)'],
                  ['Apotek LakuFarma', 'ATTK · Resep, Racikan & PIO'],
                  ['Apotek Granada', 'Pharmacy Assistant Internship'],
                  ['SMK Letris 2', 'Vocational Pharmacy Foundation'],
                ].map(([t, s]) => (
                  <div
                    key={t}
                    style={{
                      padding: '16px 20px',
                      borderRadius: 4,
                      backgroundColor: 'rgba(28, 25, 40, 0.78)',
                      border: `1px solid ${PALETTE.lineSubtle}`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        color: PALETTE.inkPrimary,
                      }}
                    >
                      {t}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        color: PALETTE.lavenderSoft,
                        marginTop: 4,
                      }}
                    >
                      {s}
                    </div>
                  </div>
                ))}
              </div>
            </KineticLine>
          </div>

          <div
            style={{
              flex: 0.85,
              height: 680,
              borderRadius: 6,
              overflow: 'hidden',
              border: `1.5px solid ${PALETTE.lineAccent}`,
              boxShadow: '0 32px 72px rgba(0, 0, 0, 0.68)',
              position: 'relative',
              transform: `translateY(${interpolate(
                act2Spring,
                [0, 1],
                [50, 0]
              )}px)`,
            }}
          >
            <Img
              src={staticFile('media/formal-real.webp')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 15%',
                transform: `scale(${act2PortraitDrift})`,
                filter: 'contrast(1.06) saturate(1.02)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(12, 12, 16, 0.92) 0%, transparent 45%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 28,
                right: 28,
                bottom: 24,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
              }}
            >
              <div>
                <div style={{ fontFamily: FONTS.serif, fontSize: 24, fontWeight: 600 }}>
                  Nur Abdullah Kholiq
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    color: PALETTE.lavender,
                    marginTop: 4,
                  }}
                >
                  CLASS PRESIDENT · STIKES WDH
                </div>
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  padding: '6px 14px',
                  borderRadius: 2,
                  backgroundColor: 'rgba(109, 78, 166, 0.28)',
                  border: `1px solid ${PALETTE.lineAccent}`,
                  color: PALETTE.inkPrimary,
                }}
              >
                DAGUSIBU &amp; PIO
              </div>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT III (345 - 585f): INTERACTIVE HEALTH WEB APPS */}
      {frame >= 345 && frame < 590 && (
        <AbsoluteFill style={{ opacity: act3Opacity }}>
          <AbsoluteFill
            style={{
              filter: 'blur(18px) brightness(0.26) saturate(0.9)',
              transform: 'scale(1.12)',
            }}
          >
            <Img
              src={staticFile(activeApp.artwork)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AbsoluteFill>

          <AbsoluteFill
            style={{
              background:
                'radial-gradient(circle at 75% 45%, rgba(109, 78, 166, 0.28) 0%, rgba(12, 12, 16, 0.88) 72%)',
              padding: '130px 110px',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 56,
            }}
          >
            <div
              style={{
                flex: 0.9,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                transform: `translateY(${interpolate(
                  appCardSpring,
                  [0, 1],
                  [28, 0]
                )}px)`,
                opacity: interpolate(appLocal, [0, 14], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.22em',
                  color: PALETTE.lavender,
                }}
              >
                {`0${appIdx + 1} / 03 // ${activeApp.kicker}`}
              </div>
              <h2
                style={{
                  margin: 0,
                  fontFamily: FONTS.serif,
                  fontSize: 62,
                  fontWeight: 600,
                  lineHeight: 1.05,
                  letterSpacing: '-0.025em',
                }}
              >
                {activeApp.title}
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: 23,
                  lineHeight: 1.5,
                  color: PALETTE.inkSecondary,
                }}
              >
                {activeApp.desc}
              </p>
              <div
                style={{
                  marginTop: 8,
                  alignSelf: 'flex-start',
                  padding: '10px 22px',
                  borderRadius: 2,
                  backgroundColor: 'rgba(109, 78, 166, 0.26)',
                  border: `1px solid ${PALETTE.lineAccent}`,
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  letterSpacing: '0.14em',
                  color: PALETTE.lavenderSoft,
                }}
              >
                {activeApp.badge}
              </div>
            </div>

            <div
              style={{
                flex: 1.15,
                height: 620,
                borderRadius: 6,
                overflow: 'hidden',
                border: `1.5px solid ${PALETTE.lineAccent}`,
                boxShadow: '0 36px 90px rgba(0, 0, 0, 0.72)',
                backgroundColor: '#0C0C10',
                position: 'relative',
                transform: `perspective(1200px) rotateY(-4deg) scale(${interpolate(
                  appLocal,
                  [0, 80],
                  [0.98, 1.03]
                )})`,
              }}
            >
              <Img
                src={staticFile(activeApp.screenshot)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'contrast(1.06) saturate(1.05)',
                }}
              />
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ACT IV (585 - 780f): CREATIVE STUDIO & LIVE BROADCAST */}
      {frame >= 585 && frame < 785 && (
        <AbsoluteFill
          style={{
            opacity: act4Opacity,
            background:
              'linear-gradient(125deg, #0D0C12 0%, #1B1629 50%, #0C0C10 100%)',
            padding: '130px 110px',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 58,
          }}
        >
          <div
            style={{
              flex: 1.05,
              height: 640,
              borderRadius: 6,
              overflow: 'hidden',
              border: `1.5px solid ${PALETTE.lineAccent}`,
              boxShadow: '0 32px 80px rgba(0, 0, 0, 0.68)',
              position: 'relative',
              backgroundColor: '#0C0C10',
            }}
          >
            <Img
              src={staticFile(activeProof.img)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${proofScale})`,
                filter: 'contrast(1.08) saturate(1.04)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to top, rgba(12, 12, 16, 0.94) 0%, transparent 48%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 28,
                right: 28,
                bottom: 24,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    letterSpacing: '0.18em',
                    color: PALETTE.lavender,
                  }}
                >
                  {activeProof.label}
                </div>
                <div style={{ fontFamily: FONTS.serif, fontSize: 28, fontWeight: 600, marginTop: 4 }}>
                  {activeProof.metric}
                </div>
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  color: PALETTE.lavenderSoft,
                }}
              >
                {`0${proofIdx + 1} / 04`}
              </div>
            </div>
          </div>

          <div
            style={{
              flex: 0.95,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <KineticLine delay={590}>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  letterSpacing: '0.24em',
                  color: PALETTE.lavender,
                }}
              >
                04 // CREATIVE STUDIO &amp; LIVE BROADCAST
              </div>
            </KineticLine>
            <KineticLine delay={598}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: FONTS.serif,
                  fontSize: 60,
                  fontWeight: 600,
                  lineHeight: 1.05,
                  letterSpacing: '-0.025em',
                }}
              >
                Canva, CapCut &amp;
                <br />
                <span style={{ color: PALETTE.lavender, fontStyle: 'italic' }}>
                  Live Property Host.
                </span>
              </h2>
            </KineticLine>
            <KineticLine delay={608}>
              <p
                style={{
                  margin: 0,
                  fontSize: 22,
                  lineHeight: 1.55,
                  color: PALETTE.inkSecondary,
                }}
              >
                9 months scaling Apotek LakuFarma digital channels &amp; 3
                marketplaces (TikTok Shop, Shopee, Tokopedia), hosting live
                property broadcasts for Winfield BSD, and curating medical
                literature at @breatodox_.
              </p>
            </KineticLine>
          </div>
        </AbsoluteFill>
      )}

      {/* ACT V (780 - 960f): END CREDITS & CONTACT SLATE */}
      {frame >= 780 && (
        <AbsoluteFill
          style={{
            opacity: act5Opacity,
            alignItems: 'center',
            justifyContent: 'center',
            background:
              'radial-gradient(circle at 50% 42%, #211B33 0%, #0C0C10 82%)',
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
              gap: 22,
              transform: `scale(${interpolate(act5Spring, [0, 1], [0.94, 1])})`,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 118,
                height: 118,
                borderRadius: '50%',
                overflow: 'hidden',
                border: `2px solid ${PALETTE.lavender}`,
                backgroundColor: PALETTE.bgElevated,
                boxShadow: '0 24px 56px rgba(109, 78, 166, 0.48)',
              }}
            >
              <Img
                src={staticFile('media/studio-real.webp')}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 20%',
                }}
              />
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 15,
                letterSpacing: '0.28em',
                color: PALETTE.lavender,
              }}
            >
              OPEN FOR PHARMACY, LIVE HOST &amp; WEB COLLABORATION
            </div>

            <div
              style={{
                fontFamily: FONTS.serif,
                fontSize: 68,
                fontWeight: 600,
                letterSpacing: '-0.025em',
                color: PALETTE.inkPrimary,
              }}
            >
              Nur Abdullah Kholiq
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 18,
                fontFamily: FONTS.mono,
                fontSize: 16,
                color: PALETTE.inkSecondary,
              }}
            >
              <span>snowypalter@gmail.com</span>
              <span style={{ color: PALETTE.lavender }}>•</span>
              <span>WA 087824890792</span>
              <span style={{ color: PALETTE.lavender }}>•</span>
              <span>@nurabdullahkholiq_</span>
              <span style={{ color: PALETTE.lavender }}>•</span>
              <span>Tangerang, Indonesia</span>
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* CINEMATIC LIGHT LEAKS & ANAMORPHIC LENS FLARES */}
      <AnamorphicFlare triggerFrame={24} duration={36} yPercent={42} />
      <LightLeakFlash triggerFrame={162} duration={20} />
      <AnamorphicFlare triggerFrame={166} duration={30} yPercent={50} />
      <LightLeakFlash triggerFrame={342} duration={20} />
      <AnamorphicFlare triggerFrame={348} duration={32} yPercent={44} />
      <AnamorphicFlare triggerFrame={426} duration={24} yPercent={56} />
      <AnamorphicFlare triggerFrame={506} duration={24} yPercent={48} />
      <LightLeakFlash triggerFrame={582} duration={20} />
      <AnamorphicFlare
        triggerFrame={586}
        duration={30}
        yPercent={52}
        color="rgba(179, 154, 227, 0.72)"
      />
      <LightLeakFlash triggerFrame={776} duration={24} />
      <AnamorphicFlare
        triggerFrame={782}
        duration={42}
        yPercent={50}
        color="rgba(179, 154, 227, 0.78)"
      />

      {/* FILM COLOR GRADE, 2.39:1 LETTERBOX & DIRECTOR HUD */}
      <FilmGradeOverlay grainOpacity={0.075} auraIntensity={0.22} />
      <AnamorphicLetterbox barHeight={106} fadeInFrames={24} />
      <CinemaHUD
        chapterLabel={chapterLabel}
        reelLabel="SHOWCASE FILM // PURPLE OBSIDIAN"
      />
    </AbsoluteFill>
  );
};
