// Imagen para compartir /repercusion/en-los-medios (Sandra, 4 dic 2026: con el logo solo «desmerece»).
// Uso: FONDO=~/proyectos/slph-portadas-entrevistas/fondo-oriana-background5.jpg node scripts/og-en-los-medios.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from '@playwright/test';

const raiz = process.cwd();
const b64 = (f) => fs.readFileSync(path.resolve(raiz, f)).toString('base64');
const fuente = (f) => `url(data:font/woff;base64,${b64(f)}) format('woff')`;
const FONDO = `data:image/jpeg;base64,${fs.readFileSync(process.env.FONDO).toString('base64')}`;
const portada = async (id) => 'data:image/webp;base64,' + (await sharp(`src/assets/portadas-entrevistas/${id}.webp`).resize(600).webp({ quality: 85 }).toBuffer()).toString('base64');
const ola = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 17.54' preserveAspectRatio='none' fill='%23fadeaa'><path d='M0 5.45Q10.33 3.07 16.42 2.15Q22.52 1.23 28.87 0.74Q35.23 0.24 42.12 0.12Q49.01 0 58.54 0.52Q68.08 1.04 89.54 3.97Q110.99 6.89 123.44 7.89Q135.89 8.9 145.83 9.06Q155.76 9.22 163.84 8.85Q171.92 8.48 179.07 7.74Q186.23 7.01 193.11 5.81L200 4.6L200 4.9Q190.99 7.17 183.31 8.43Q175.63 9.7 169.4 10.29Q163.18 10.88 154.7 11.23Q146.23 11.58 136.69 11.32Q127.15 11.06 120.79 10.58Q114.44 10.11 107.02 9.26Q99.6 8.42 83.18 5.98Q66.75 3.53 58.28 2.88Q49.8 2.24 42.78 2.14Q35.76 2.04 28.87 2.38Q21.99 2.71 16.29 3.31Q10.6 3.9 5.3 4.81L0 5.72Z'/></svg>")`;

// Los cuatro hitos (Sandra, 4 dic 2026): Canarias es Cultura arriba, Noa, Radio ECCA (Filarmónica), Enjoy (en inglés)
const ids = ['entrevista-en-canarias-es-cultura', 'radio-las-palmas-la-pequena-betta-2023', 'radio-ecca-2021', 'entrevista-en-enjoy'];
const P = await Promise.all(ids.map(portada));
// Abanico: [left, top, giro]
// Cuadrícula 2 × 2, para que se lean los cuatro titulares enteros
const pos = [[598, 92, -2], [892, 104, 2], [604, 334, 1.5], [898, 322, -1.5]];

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:L;src:${fuente('node_modules/@fontsource/londrina-solid/files/londrina-solid-latin-900-normal.woff')};font-weight:900}
@font-face{font-family:V;src:${fuente('node_modules/@fontsource/varela-round/files/varela-round-latin-400-normal.woff')}}
*{margin:0;box-sizing:border-box} html,body{width:1200px;height:630px;overflow:hidden}
body{position:relative;font-family:V;color:#f8f8fc;background:linear-gradient(90deg, rgba(6,18,56,.78) 0%, rgba(6,18,56,.45) 50%, rgba(6,18,56,.15) 100%), url(${FONDO}) center/cover}
.k{position:absolute;left:72px;top:88px;display:flex;align-items:center;gap:18px;font-family:L;font-weight:900;font-size:24px;letter-spacing:.32em;text-transform:uppercase;color:#fadeaa}
.k .l{width:56px;height:2px;background:#fadeaa}
h1{position:absolute;left:72px;top:150px;font-family:L;font-weight:900;font-size:118px;line-height:.95}
.d{display:inline-block;color:#fadeaa;background-image:${ola};background-repeat:no-repeat;background-position:0 100%;background-size:100% .34em;padding-bottom:.14em}
p{position:absolute;left:72px;top:400px;width:500px;font-size:30px;line-height:1.3;color:rgba(248,248,252,.9)}
.logo{position:absolute;left:72px;bottom:56px;height:84px}
.c{position:absolute;width:276px;border-radius:12px;box-shadow:0 0 0 2px rgba(250,222,170,.75),0 22px 48px -18px rgba(250,222,170,.55),0 18px 40px rgba(0,0,0,.45)}
</style></head><body>
<div class="k"><span class="l"></span>Repercusión</div>
<h1>En los<br><span class="d">medios</span></h1>
<p>Radio, televisión y prensa que han dado voz al mar</p>
<img class="logo" src="data:image/webp;base64,${b64('public/assets/logo-borde.webp')}">
${P.map((s, i) => `<img class="c" src="${s}" style="left:${pos[i][0]}px;top:${pos[i][1]}px;transform:rotate(${pos[i][2]}deg)">`).join('')}
</body></html>`;

const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'load' });
await sharp(await p.screenshot()).jpeg({ quality: 86 }).toFile('public/assets/og-en-los-medios.jpg');
await b.close();
console.log('public/assets/og-en-los-medios.jpg');
