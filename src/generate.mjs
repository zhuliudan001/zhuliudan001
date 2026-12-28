/**
 * Liquid Glass G2 — Deep Refraction Droplet (thick convex liquid glass over original 01 moire)
 * Same original 01 background & layout skeleton as G1, pushed toward a viscous lens droplet:
 * thicker bevel ring (24px) with stronger magnifying refraction (1.30x), slightly clearer
 * frosted core (stdDeviation 9, lower milk veil) so wave motion breathes through, richer top
 * specular arc and a touch more visible (still restrained) cyan/magenta edge dispersion.
 * Pure Node built-in modules. Usage: node src/generate.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SELF = fileURLToPath(import.meta.url);
const OUT = path.resolve(path.dirname(SELF), '../assets/opart.svg');

const SANS = "Inter,'Segoe UI','Helvetica Neue',Arial,'PingFang SC','Microsoft YaHei',sans-serif";
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

const CX = 430, CY = 282;
const BX = CX + 22, BY = CY - 12;
const PITCH_A = 8.8, WIDTH_A = 4.2;
const PITCH_B = 10.1, WIDTH_B = 4.6;
const COUNT = 104;

// Plaque geometry (left-bottom near original, larger radius rx=42)
const PX = 56, PY = 384, PW = 1088, PH = 168, RX = 42;
const PCX = PX + PW / 2, PCY = PY + PH / 2;
// Liquid glass optical parameters (droplet lens character)
const BEVEL_N = 24;          // thick refraction rim band
const RIM_SCALE = 1.3;       // strong lens magnification in rim band
const FROST_BLUR = 9;        // clearer frosted core (more live wave motion)
const RIM_BLUR = 1.6;        // crisper refracted edge rings
const TINT_OPACITY = 0.6;   // more transparent warm-ivory veil
const DISP_OPACITY = 0.5;    // slightly more visible dispersion

function rings(cx, cy, pitch, count) {
  let s = '';
  for (let i = 1; i <= count; i++) {
    s += `<circle cx="${cx}" cy="${cy}" r="${+(i * pitch).toFixed(2)}"/>`;
  }
  return s;
}

function rr(x, y, w, h, r) {
  const r2 = +r.toFixed(2);
  return `M${x + r2} ${y}H${+(x + w - r2).toFixed(2)}A${r2} ${r2} 0 0 1 ${+(x + w).toFixed(2)} ${y + r2}` +
    `V${+(y + h - r2).toFixed(2)}A${r2} ${r2} 0 0 1 ${+(x + w - r2).toFixed(2)} ${+(y + h).toFixed(2)}` +
    `H${x + r2}A${r2} ${r2} 0 0 1 ${x} ${+(y + h - r2).toFixed(2)}V${y + r2}A${r2} ${r2} 0 0 1 ${x + r2} ${y}Z`;
}

const IX = PX + BEVEL_N, IY = PY + BEVEL_N, IW = PW - 2 * BEVEL_N, IH = PH - 2 * BEVEL_N;
const IRX = Math.max(4, RX - BEVEL_N);
const outerD = rr(PX, PY, PW, PH, RX);
const innerD = rr(IX, IY, IW, IH, IRX);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 1200 600" role="img" aria-labelledby="g-t g-d">
<title id="g-t">KEITH — Liquid Glass Moiré (Deep Refraction)</title>
<desc id="g-d">Original warm-ivory and ink optical moire rings flow beneath a deep liquid-glass droplet plaque. Thick beveled edges magnify and bend the moving rings at 1.3x while the semi-clear frosted center lets blurred wave motion breathe beneath crisp KEITH lettering.</desc>
<defs>
  <g id="bgScene">
    <rect width="1200" height="600" fill="#f5f1e8"/>
    <g fill="none" stroke="#111111" stroke-width="${WIDTH_A}">${rings(CX, CY, PITCH_A, COUNT)}</g>
    <g class="ringsB" fill="none" stroke="#111111" stroke-width="${WIDTH_B}">${rings(BX, BY, PITCH_B, COUNT)}</g>
  </g>
  <clipPath id="glassClip"><path d="${outerD}"/></clipPath>
  <clipPath id="rimBandClip"><path d="${outerD}${innerD}" clip-rule="evenodd"/></clipPath>
  <clipPath id="sideClip">
    <rect x="${PX}" y="${PY}" width="26" height="${PH}" rx="${RX}"/>
    <rect x="${PX + PW - 26}" y="${PY}" width="26" height="${PH}" rx="${RX}"/>
  </clipPath>

  <filter id="frostBlur" filterUnits="userSpaceOnUse" x="0" y="0" width="1200" height="600" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="${FROST_BLUR}"/>
  </filter>
  <filter id="rimBlur" filterUnits="userSpaceOnUse" x="-100" y="-100" width="1400" height="800" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="${RIM_BLUR}"/>
  </filter>
  <filter id="dropBlur" filterUnits="userSpaceOnUse" x="${PX - 80}" y="${PY - 60}" width="${PW + 160}" height="${PH + 160}" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="23"/>
  </filter>
  <filter id="contactBlur" filterUnits="userSpaceOnUse" x="${PX - 40}" y="${PY - 20}" width="${PW + 80}" height="${PH + 80}" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="8"/>
  </filter>
  <filter id="innerSoft" x="-10%" y="-20%" width="120%" height="140%" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="1.6"/>
  </filter>
  <filter id="topSoft" x="-10%" y="-60%" width="120%" height="220%" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="5.5"/>
  </filter>
  <filter id="causticSoft" x="-20%" y="-40%" width="140%" height="180%" color-interpolation-filters="sRGB">
    <feGaussianBlur stdDeviation="2"/>
  </filter>

  <radialGradient id="coreGlow" cx="0.38" cy="0.4" r="0.65">
    <stop offset="0" stop-color="#fbf9f4" stop-opacity="0.34"/>
    <stop offset="1" stop-color="#fbf9f4" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="rimStrokeGrad" x1="0.12" y1="0" x2="0.4" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="1"/>
    <stop offset="0.3" stop-color="#ffffff" stop-opacity="0.78"/>
    <stop offset="0.65" stop-color="#ffffff" stop-opacity="0.28"/>
    <stop offset="1" stop-color="#fff2d6" stop-opacity="0.78"/>
  </linearGradient>
  <linearGradient id="innerHairGrad" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/>
    <stop offset="0.45" stop-color="#ffffff" stop-opacity="0.25"/>
    <stop offset="1" stop-color="#ffffff" stop-opacity="0.6"/>
  </linearGradient>
  <linearGradient id="sheenGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.5"/>
    <stop offset="0.26" stop-color="#ffffff" stop-opacity="0.16"/>
    <stop offset="0.6" stop-color="#ffffff" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="topGlowGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/>
    <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="depthGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0.64" stop-color="#fff7e6" stop-opacity="0"/>
    <stop offset="1" stop-color="#fff7e6" stop-opacity="0.42"/>
  </linearGradient>
  <linearGradient id="rimVeilGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/>
    <stop offset="0.45" stop-color="#f5f1e8" stop-opacity="0.06"/>
    <stop offset="1" stop-color="#ffffff" stop-opacity="0.34"/>
  </linearGradient>
</defs>
<style>
  .ringsB{transform-origin:${BX}px ${BY}px;transform-box:view-box;animation:drift 16s ease-in-out infinite alternate}
  @keyframes drift{
    0%{transform:translate(-18px,-10px) scale(0.995)}
    50%{transform:translate(4px,6px) scale(1.022)}
    100%{transform:translate(24px,14px) scale(1.048)}
  }
  .pulseBar{transform-origin:0 50%;transform-box:fill-box;animation:bar 16s ease-in-out infinite alternate}
  @keyframes bar{0%{transform:scaleX(0.25)}100%{transform:scaleX(1)}}
  @media (prefers-reduced-motion:reduce){
    .ringsB{animation:none!important;transform:translate(9px,5px) scale(1.018)}
    .pulseBar{animation:none!important;transform:scaleX(0.72)}
  }
</style>

<!-- Live moire background -->
<use href="#bgScene"/>

<!-- Levitating droplet shadow -->
<rect x="${PX + 4}" y="${PY + 20}" width="${PW - 8}" height="${PH}" rx="${RX}" fill="#1a1814" opacity="0.2" filter="url(#dropBlur)"/>
<rect x="${PX + 16}" y="${PY + 8}" width="${PW - 32}" height="${PH}" rx="${RX}" fill="#1a1814" opacity="0.14" filter="url(#contactBlur)"/>

<!-- Semi-clear frosted core -->
<g clip-path="url(#glassClip)">
  <use href="#bgScene" filter="url(#frostBlur)"/>
  <rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="#f5f1e8" opacity="${TINT_OPACITY}"/>
  <rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="url(#coreGlow)"/>
  <rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="url(#sheenGrad)"/>
  <rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="url(#depthGrad)"/>
</g>

<!-- Thick convex refraction rim -->
<g clip-path="url(#rimBandClip)">
  <g transform="translate(${PCX},${PCY}) scale(${RIM_SCALE}) translate(${-PCX},${-PCY})">
    <use href="#bgScene" filter="url(#rimBlur)"/>
  </g>
  <rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" fill="url(#rimVeilGrad)"/>
</g>

<!-- Deep inner lens shading + prominent curved top specular highlight -->
<g clip-path="url(#glassClip)">
  <path d="${innerD}" fill="none" stroke="#ffffff" stroke-opacity="0.78" stroke-width="2.8" filter="url(#innerSoft)"/>
  <path d="${innerD}" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1"/>
  <path d="${rr(PX + 34, PY + 3, PW - 68, 36, 18)}" fill="url(#topGlowGrad)" opacity="0.85" filter="url(#topSoft)"/>
  <!-- Bright caustic crescent on the inner bottom rim (bounced refracted light) -->
  <rect x="${IX + 30}" y="${IY + IH - 7}" width="${IW - 60}" height="6" rx="3" fill="#ffffff" opacity="0.55" filter="url(#causticSoft)"/>
</g>

<!-- Polished specular rims -->
<rect x="${PX + 1}" y="${PY + 1}" width="${PW - 2}" height="${PH - 2}" rx="${RX - 1}" fill="none" stroke="url(#rimStrokeGrad)" stroke-width="2"/>
<rect x="${PX + 4.5}" y="${PY + 4.5}" width="${PW - 9}" height="${PH - 9}" rx="${RX - 4.5}" fill="none" stroke="url(#innerHairGrad)" stroke-width="1.1"/>

<!-- Slightly more visible but still restrained cyan/magenta dispersion on side bevels -->
<g clip-path="url(#sideClip)" fill="none">
  <path d="${outerD}" transform="translate(-1.7,0)" stroke="#7dd3fc" stroke-opacity="${DISP_OPACITY}" stroke-width="1.8"/>
  <path d="${outerD}" transform="translate(1.7,0)" stroke="#fb7185" stroke-opacity="${+(DISP_OPACITY * 0.92).toFixed(2)}" stroke-width="1.8"/>
</g>

<!-- Crisp typography floating on the glass face -->
<text x="92" y="${PY + 120}" font-family="${SANS}" font-size="120" font-weight="900" letter-spacing="-4" fill="#111111">KEITH</text>
<text x="1104" y="${PY + 56}" text-anchor="end" font-family="${SANS}" font-size="24" font-weight="600" fill="#111111">Made of lines, waves &amp; code.</text>
<text x="1104" y="${PY + 89}" text-anchor="end" font-family="${MONO}" font-size="11.5" letter-spacing="1.4" fill="#3f3d38">MOIRÉ INTERFERENCE · 2×104 RINGS · 8.8 / 10.1 PX</text>
<rect x="902" y="${PY + 114}" width="202" height="4" rx="2" fill="#111111" opacity="0.16"/>
<rect class="pulseBar" x="902" y="${PY + 114}" width="202" height="4" rx="2" fill="#111111" opacity="0.8"/>
</svg>
`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, svg, 'utf8');
const kb = (Buffer.byteLength(svg) / 1024).toFixed(1);
console.log(`[g2-refraction] wrote ${OUT} (${kb} KB) | 1200x600 | bevel ${BEVEL_N}px scale ${RIM_SCALE} frost ${FROST_BLUR}px`);
