import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { execSync } from 'node:child_process';

const SVG_CONTENT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <!-- Background deep emerald-black matrix gradient -->
    <linearGradient id="bgGrad" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="#1E5241"/>
      <stop offset="38%" stop-color="#12352A"/>
      <stop offset="76%" stop-color="#0B221B"/>
      <stop offset="100%" stop-color="#05140F"/>
    </linearGradient>

    <!-- Brushed Brass Border Gradient -->
    <linearGradient id="brassBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCEAB8"/>
      <stop offset="28%" stop-color="#D4AF67"/>
      <stop offset="68%" stop-color="#9C762E"/>
      <stop offset="100%" stop-color="#5E4314"/>
    </linearGradient>

    <!-- Brass Rivet / Alignment Nick Gradient -->
    <linearGradient id="brassGrad" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#8A6829"/>
      <stop offset="50%" stop-color="#E5C98B"/>
      <stop offset="100%" stop-color="#8A6829"/>
    </linearGradient>

    <!-- Raised Letter Monogram Gradient -->
    <linearGradient id="ivoryGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="25%" stop-color="#FBF8EE"/>
      <stop offset="100%" stop-color="#E5DEC9"/>
    </linearGradient>

    <!-- Gold relief 3D drop shadow -->
    <filter id="monogramRelief" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="2" stdDeviation="0" flood-color="#FFFDF7" flood-opacity="0.9"/>
      <feDropShadow dx="0" dy="5" stdDeviation="0" flood-color="#C8A15A" flood-opacity="1"/>
      <feDropShadow dx="0" dy="9" stdDeviation="0" flood-color="#6E4F1A" flood-opacity="1"/>
      <feDropShadow dx="0" dy="18" stdDeviation="12" flood-color="#000000" flood-opacity="0.8"/>
    </filter>

    <!-- Fine metal texture pattern -->
    <radialGradient id="specularGleam" cx="30%" cy="25%" r="70%">
      <stop offset="0%" stop-color="rgba(255,253,247,0.18)"/>
      <stop offset="45%" stop-color="rgba(255,253,247,0.04)"/>
      <stop offset="85%" stop-color="rgba(0,0,0,0.35)"/>
      <stop offset="100%" stop-color="rgba(0,0,0,0.6)"/>
    </radialGradient>
  </defs>

  <!-- Base Movable-Type Type-Block Body -->
  <rect x="20" y="20" width="472" height="472" rx="92" fill="url(#bgGrad)"/>
  <rect x="20" y="20" width="472" height="472" rx="92" fill="url(#specularGleam)"/>
  
  <!-- Outer Machined Brass Bevel Border -->
  <rect x="20" y="20" width="472" height="472" rx="92" fill="none" stroke="url(#brassBorder)" stroke-width="16"/>

  <!-- Inner Specular Incision Ring -->
  <rect x="36" y="36" width="440" height="440" rx="76" fill="none" stroke="rgba(255, 253, 247, 0.26)" stroke-width="2.5"/>

  <!-- Four Machined Brass Corner Rivets -->
  <g id="rivets">
    <!-- Top Left -->
    <circle cx="72" cy="72" r="9" fill="#E5C98B" stroke="#6E4F1A" stroke-width="2.5"/>
    <circle cx="70" cy="70" r="2.8" fill="#FFFDF7"/>
    <!-- Top Right -->
    <circle cx="440" cy="72" r="9" fill="#E5C98B" stroke="#6E4F1A" stroke-width="2.5"/>
    <circle cx="438" cy="70" r="2.8" fill="#FFFDF7"/>
    <!-- Bottom Left -->
    <circle cx="72" cy="440" r="9" fill="#E5C98B" stroke="#6E4F1A" stroke-width="2.5"/>
    <circle cx="70" cy="438" r="2.8" fill="#FFFDF7"/>
    <!-- Bottom Right -->
    <circle cx="440" cy="440" r="9" fill="#E5C98B" stroke="#6E4F1A" stroke-width="2.5"/>
    <circle cx="438" cy="438" r="2.8" fill="#FFFDF7"/>
  </g>

  <!-- Editorial Monogram Serif 'B' with Sculpted Bowls & Bracketed Serifs -->
  <g filter="url(#monogramRelief)">
    <path d="M 160 114
             L 264 114
             C 316 114 348 136 348 178
             C 348 206 332 226 304 238
             C 342 248 366 274 366 314
             C 366 364 326 394 268 394
             L 160 394
             L 160 366
             C 184 366 195 356 195 334
             L 195 174
             C 195 152 184 142 160 142
             Z
             M 235 146
             L 235 232
             L 262 232
             C 288 232 306 218 306 189
             C 306 160 288 146 262 146
             Z
             M 235 260
             L 235 362
             L 266 362
             C 298 362 322 346 322 311
             C 322 276 298 260 266 260
             Z"
          fill="url(#ivoryGrad)"
          stroke="#C8A15A"
          stroke-width="2.5"
          stroke-linejoin="round"/>
  </g>

  <!-- Gutenberg Movable-Type Alignment Nick (Brass Inset Bar at Bottom) -->
  <rect x="192" y="442" width="128" height="13" rx="6.5" fill="url(#brassGrad)" stroke="#5E4314" stroke-width="1.5"/>
</svg>`;

async function main() {
  const publicDir = path.resolve('public');
  const appDir = path.resolve('app');

  // 1. Write the vector SVG favicon
  const svgPath = path.join(publicDir, 'favicon.svg');
  fs.writeFileSync(svgPath, SVG_CONTENT, 'utf8');
  console.log('✓ Written', svgPath);

  // 2. Generate PNG variants
  const variants = [
    { name: 'favicon-16x16.png', size: 16 },
    { name: 'favicon-32x32.png', size: 32 },
    { name: 'favicon-48x48.png', size: 48 },
    { name: 'apple-touch-icon.png', size: 180 },
    { name: 'icon-192x192.png', size: 192 },
    { name: 'icon-512x512.png', size: 512 },
  ];

  for (const variant of variants) {
    const dest = path.join(publicDir, variant.name);
    await sharp(Buffer.from(SVG_CONTENT))
      .resize(variant.size, variant.size)
      .png({ compressionLevel: 9 })
      .toFile(dest);
    console.log(`✓ Generated ${variant.name} (${variant.size}x${variant.size})`);
  }

  // 3. Generate multi-resolution favicon.ico (16, 32, 48) using Python Pillow
  execSync('python scripts/create-ico.py', { stdio: 'inherit' });

  // 4. Remove intermediate favicon-48x48.png
  const p48 = path.join(publicDir, 'favicon-48x48.png');
  if (fs.existsSync(p48)) fs.unlinkSync(p48);

  // 5. Generate site.webmanifest
  const manifest = {
    name: "BlogFlow AI — Editorial Content Studio",
    short_name: "BlogFlow",
    description: "Transform topics into citation-grounded, SEO-optimized articles with live web research and WordPress publishing.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B221B",
    theme_color: "#0B221B",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png"
      },
      {
        src: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png"
      },
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable"
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable"
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png"
      }
    ]
  };

  const manifestPath = path.join(publicDir, 'site.webmanifest');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log('✓ Generated site.webmanifest');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
