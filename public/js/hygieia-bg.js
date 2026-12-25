(function () {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CODE_STREAMS = [
    'const hygieia = createChalice({ motif: "greek-meander", serpent: "coiled", spin: "360deg" });  //  rx.verify(BPOM)',
    'function clinicalCraft(care, design) { return { precision: 0.998, style: "graffiti-stencil", live: true }; }',
    'import { Kylix, AsclepiusSerpent, SprayTag } from "@kalarma/apothecary-motion";  /* S1 Farmasi Klinis */',
    '<GreekSerpentChalice rotation="continuous" palette={["#6D4EA6", "#B39AE3", "#0C0C10"]} drips={true} />',
    'export async function dispenseDigital({ pio, dagusibu, canvas }) { return await renderGraffiti(canvas); }',
    'const streetHellenic = { columns: "ionic", key: "maeander", ink: "spray-purple", codeFlow: "60fps" };',
  ];

  // Build mathematically crisp Greek Meander (Key) segments around a circle
  function buildGreekMeanderPath(cx, cy, rInner, rOuter, count) {
    const step = (Math.PI * 2) / count;
    let d = '';
    for (let i = 0; i < count; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.25;
      const a2 = a0 + step * 0.52;
      const a3 = a0 + step * 0.78;
      const a4 = a0 + step * 0.96;
      const rMid = (rInner + rOuter) * 0.5;

      const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;

      d += `M ${p(rInner, a0)} `;
      d += `L ${p(rOuter, a0)} `;
      d += `L ${p(rOuter, a3)} `;
      d += `L ${p(rMid, a3)} `;
      d += `L ${p(rMid, a1)} `;
      d += `L ${p(rInner + 3, a1)} `;
      d += `L ${p(rInner + 3, a2)} `;
      d += `L ${p(rInner, a4)} `;
    }
    return d;
  }

  // Build classical Greek olive/laurel ticks around inner ring
  function buildLaurelRingMarkup(cx, cy, r, count) {
    let out = '';
    for (let i = 0; i < count; i++) {
      const deg = (360 / count) * i;
      const rad = (deg * Math.PI) / 180;
      const x = cx + r * Math.cos(rad);
      const y = cy + r * Math.sin(rad);
      out += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(deg + 90).toFixed(1)})">`;
      out += `<path d="M0 -7 C3 -3 3 3 0 7 C-3 3 -3 -3 0 -7 Z" fill="currentColor" opacity="0.55" />`;
      out += `</g>`;
    }
    return out;
  }

  const MEANDER_PATH = buildGreekMeanderPath(200, 200, 146, 166, 20);
  const LAUREL_MARKUP = buildLaurelRingMarkup(200, 200, 122, 16);

  function createChaliceEmblemSVG(uid) {
    return `
      <svg class="hygieia-ring-svg" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="sprayMist-${uid}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="var(--graf-accent)" stop-opacity="0.34" />
            <stop offset="55%" stop-color="var(--graf-primary)" stop-opacity="0.14" />
            <stop offset="100%" stop-color="var(--graf-primary)" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Spray-Paint Halftone Mist & Graffiti Splatters -->
        <circle cx="200" cy="200" r="186" fill="url(#sprayMist-${uid})" />
        <g class="graffiti-splatters" fill="var(--graf-primary)">
          <circle cx="62" cy="96" r="4" opacity="0.52" />
          <circle cx="76" cy="84" r="2.2" opacity="0.4" />
          <circle cx="48" cy="112" r="1.8" opacity="0.46" />
          <circle cx="338" cy="108" r="4.4" opacity="0.46" />
          <circle cx="352" cy="126" r="2.5" opacity="0.38" />
          <circle cx="324" cy="92" r="1.7" opacity="0.42" />
          <circle cx="88" cy="316" r="3.6" opacity="0.42" />
          <circle cx="72" cy="304" r="1.9" opacity="0.36" />
          <circle cx="316" cy="308" r="4.6" opacity="0.48" />
          <circle cx="334" cy="292" r="2.2" opacity="0.36" />
          <circle cx="298" cy="322" r="1.6" opacity="0.42" />
        </g>

        <!-- Graffiti Paint Drips & Wildstyle Brush Slash -->
        <g class="graffiti-drips" stroke="var(--graf-primary)" fill="var(--graf-primary)">
          <path d="M56 266 C112 316, 198 338, 304 304" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.30" />
          <path d="M74 282 C142 326, 224 334, 294 314" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.5" />
          <path d="M294 314 L278 304 M294 314 L283 328" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.54" />
          <path d="M108 320 v30 a3 3 0 0 0 6 0 v-30 Z" opacity="0.34" stroke="none" />
          <path d="M124 326 v44 a2.5 2.5 0 0 0 5 0 v-44 Z" opacity="0.28" stroke="none" />
          <path d="M276 314 v36 a3 3 0 0 0 6 0 v-36 Z" opacity="0.34" stroke="none" />
          <path d="M290 306 v20 a2 2 0 0 0 4 0 v-20 Z" opacity="0.28" stroke="none" />
          <!-- Graffiti Crown Accent Top-Left -->
          <path d="M78 78 L86 58 L98 72 L110 54 L118 76 L132 62 L126 84 Z" stroke-width="2.4" stroke-linejoin="round" fill="none" opacity="0.42" />
        </g>

        <!-- Outer Rotating Greek Meander (Key) Ring -->
        <g class="hygieia-ring-outer" color="var(--graf-primary)">
          <circle cx="200" cy="200" r="170" stroke="currentColor" stroke-width="1" stroke-dasharray="6 4" opacity="0.48" />
          <circle cx="200" cy="200" r="142" stroke="currentColor" stroke-width="1.2" opacity="0.52" />
          <path d="${MEANDER_PATH}" stroke="currentColor" stroke-width="2" stroke-linejoin="miter" fill="none" opacity="0.76" />
        </g>

        <!-- Inner Counter-Rotating Greek Laurel & Circuit Ring -->
        <g class="hygieia-ring-inner" color="var(--graf-accent)">
          <circle cx="200" cy="200" r="130" stroke="currentColor" stroke-width="1" stroke-dasharray="2 7" opacity="0.58" />
          <circle cx="200" cy="200" r="113" stroke="currentColor" stroke-width="0.9" opacity="0.4" />
          ${LAUREL_MARKUP}
        </g>
      </svg>

      <!-- Centerpiece: 3D-Rotating Greek Bowl of Hygieia (Cawan Ular Ala Yunani) -->
      <div class="hygieia-chalice-stage" aria-hidden="true">
        <svg class="hygieia-chalice-svg" viewBox="0 0 400 400" fill="none">
          <defs>
            <linearGradient id="chaliceGrad-${uid}" x1="140" y1="100" x2="260" y2="270" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="var(--graf-highlight)" />
              <stop offset="55%" stop-color="var(--graf-primary)" />
              <stop offset="100%" stop-color="var(--graf-ink)" />
            </linearGradient>
          </defs>

          <!-- Graffiti Stencil Halo Behind Chalice -->
          <path d="M126 168 C118 118, 166 84, 214 90 C268 96, 288 148, 266 192" stroke="var(--graf-accent)" stroke-width="4" stroke-linecap="round" stroke-dasharray="14 8" opacity="0.42" />

          <!-- Classical Greek Kylix Chalice -->
          <g class="chalice-vessel" stroke="url(#chaliceGrad-${uid})" stroke-linecap="round" stroke-linejoin="round">
            <path d="M148 148 C116 144, 112 114, 134 112 C145 111, 150 124, 141 130" stroke-width="3.4" fill="none" />
            <path d="M252 148 C284 144, 288 114, 266 112 C255 111, 250 124, 259 130" stroke-width="3.4" fill="none" />
            <ellipse cx="200" cy="142" rx="54" ry="10.5" stroke-width="3" fill="var(--graf-bowl-fill)" />
            <path d="M146 142 C149 178, 174 194, 200 196 C226 194, 251 178, 254 142" stroke-width="3.4" fill="var(--graf-bowl-fill)" />
            <path d="M155 158 L166 165 L177 158 L188 165 L200 158 L212 165 L223 158 L234 165 L245 158" stroke-width="2" fill="none" opacity="0.88" />
            <path d="M192 196 L189 250 M200 196 L200 250 M208 196 L211 250" stroke-width="2.8" fill="none" />
            <path d="M172 250 H228 L234 259 H166 Z" stroke-width="2.8" fill="var(--graf-bowl-fill)" />
            <path d="M156 259 H244 L249 268 H151 Z" stroke-width="3" fill="var(--graf-bowl-fill)" />
          </g>

          <!-- Coiled Sacred Greek Serpent (Ular Hygieia) -->
          <g class="chalice-serpent">
            <path
              d="M177 247 C164 238, 174 224, 204 222 C226 220, 224 205, 198 202 C176 199, 178 184, 208 181 C234 178, 240 156, 232 132 C226 112, 204 96, 184 106 C172 112, 169 124, 177 132"
              stroke="var(--graf-ink)"
              stroke-width="9"
              stroke-linecap="round"
              fill="none"
              opacity="0.34"
            />
            <path
              class="serpent-body-path"
              d="M177 247 C164 238, 174 224, 204 222 C226 220, 224 205, 198 202 C176 199, 178 184, 208 181 C234 178, 240 156, 232 132 C226 112, 204 96, 184 106 C172 112, 169 124, 177 132"
              stroke="var(--graf-serpent)"
              stroke-width="5.6"
              stroke-linecap="round"
              fill="none"
            />
            <path
              class="serpent-scale-pulse"
              d="M177 247 C164 238, 174 224, 204 222 C226 220, 224 205, 198 202 C176 199, 178 184, 208 181 C234 178, 240 156, 232 132 C226 112, 204 96, 184 106 C172 112, 169 124, 177 132"
              stroke="var(--graf-highlight)"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-dasharray="5 11"
              fill="none"
            />
            <path d="M177 132 C171 128, 167 133, 172 139 C177 143, 184 139, 183 133 Z" fill="var(--graf-serpent)" stroke="var(--graf-ink)" stroke-width="1.3" />
            <circle cx="174.5" cy="133.5" r="1.3" fill="var(--graf-highlight)" />
            <path d="M170 138 L164 144 M167 141 L169 146" stroke="var(--graf-highlight)" stroke-width="1.4" stroke-linecap="round" />
          </g>
        </svg>
      </div>
    `;
  }

  function createGraffitiTagSVG() {
    return `
      <svg class="graffiti-tag-svg" viewBox="0 0 560 200" fill="none" aria-hidden="true">
        <!-- Wildstyle Graffiti Brush Sweep & Spray Arrows -->
        <path d="M18 134 C94 64, 196 156, 294 82 C366 28, 444 128, 526 62" stroke="var(--graf-primary)" stroke-width="8" stroke-linecap="round" opacity="0.20" />
        <path d="M28 148 C116 86, 212 164, 314 96 C388 46, 462 124, 538 74" stroke="var(--graf-accent)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="18 8 4 8" opacity="0.38" />
        <path d="M538 74 L518 68 M538 74 L527 92" stroke="var(--graf-accent)" stroke-width="2.6" stroke-linecap="round" opacity="0.42" />
        <!-- Stencil Drip Bars -->
        <path d="M148 122 v34 a2.5 2.5 0 0 0 5 0 v-34 Z" fill="var(--graf-primary)" opacity="0.24" />
        <path d="M162 118 v48 a2 2 0 0 0 4 0 v-48 Z" fill="var(--graf-accent)" opacity="0.22" />
        <path d="M396 86 v38 a2.5 2.5 0 0 0 5 0 v-38 Z" fill="var(--graf-primary)" opacity="0.24" />
        <!-- Halftone Stencil Grid -->
        <g fill="var(--graf-primary)" opacity="0.24">
          <circle cx="44" cy="40" r="2" /><circle cx="58" cy="40" r="2" /><circle cx="72" cy="40" r="2" />
          <circle cx="44" cy="54" r="2" /><circle cx="58" cy="54" r="2" /><circle cx="72" cy="54" r="2" />
          <circle cx="468" cy="146" r="2" /><circle cx="482" cy="146" r="2" /><circle cx="496" cy="146" r="2" />
          <circle cx="468" cy="160" r="2" /><circle cx="482" cy="160" r="2" /><circle cx="496" cy="160" r="2" />
        </g>
      </svg>
    `;
  }

  function createCodeStreamsHTML(seed) {
    const lineA = CODE_STREAMS[seed % CODE_STREAMS.length];
    const lineB = CODE_STREAMS[(seed + 2) % CODE_STREAMS.length];
    const lineC = CODE_STREAMS[(seed + 4) % CODE_STREAMS.length];

    return `
      <div class="code-stream-layer">
        <div class="code-marquee-row row-1">
          <div class="code-marquee-track">
            <span>${lineA}</span>
            <span aria-hidden="true">${lineA}</span>
          </div>
        </div>
        <div class="code-marquee-row row-2">
          <div class="code-marquee-track reverse">
            <span>${lineB}</span>
            <span aria-hidden="true">${lineB}</span>
          </div>
        </div>
        <div class="code-marquee-row row-3">
          <div class="code-marquee-track slow">
            <span>${lineC}</span>
            <span aria-hidden="true">${lineC}</span>
          </div>
        </div>
      </div>
    `;
  }

  function hydrateBackdrops() {
    const hosts = document.querySelectorAll('.greek-graffiti-bg');
    hosts.forEach((host, idx) => {
      if (host.dataset.hydrated === 'true') return;
      host.dataset.hydrated = 'true';

      const placement = host.dataset.placement || 'right';
      const secondary = host.dataset.secondary === 'true';

      const primaryWrap = document.createElement('div');
      primaryWrap.className = `hygieia-emblem-slot pos-${placement}`;
      primaryWrap.innerHTML = createChaliceEmblemSVG(`p-${idx}`);

      const tagWrap = document.createElement('div');
      tagWrap.className = `graffiti-tag-slot pos-${placement}`;
      tagWrap.innerHTML = createGraffitiTagSVG();

      host.innerHTML = createCodeStreamsHTML(idx);
      host.appendChild(tagWrap);
      host.appendChild(primaryWrap);

      if (secondary) {
        const secWrap = document.createElement('div');
        secWrap.className = 'hygieia-emblem-slot pos-secondary';
        secWrap.innerHTML = createChaliceEmblemSVG(`s-${idx}`);
        host.appendChild(secWrap);
      }
    });

    if (!prefersReducedMotion) {
      let ticking = false;
      const updateParallax = () => {
        ticking = false;
        const y = window.scrollY || 0;
        document.documentElement.style.setProperty('--bg-scroll-shift', `${(y * 0.04).toFixed(1)}px`);
      };
      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateParallax);
          }
        },
        { passive: true }
      );
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrateBackdrops);
  } else {
    hydrateBackdrops();
  }
})();
