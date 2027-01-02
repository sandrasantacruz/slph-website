// Portada común de las entrevistas (1500×1000, 3:2 como las portadas de Noticias).
// Uso: node scripts/portada-entrevista.mjs entrevistas.json carpeta-salida
// entrevistas.json: [{ id, tipo: 'radio'|'tv'|'prensa', medio, programa, con, fecha,
//                      titular, destacado, personaje }]
// «destacado»: la palabra o frase del titular que va en arena con la ola.
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const [entrada, salida] = process.argv.slice(2);
// FONDO=ruta.png: fondo de imagen (los de Oriana), con un velo oscuro a la izquierda para el texto
const FONDO = process.env.FONDO ? `data:image/jpeg;base64,${fs.readFileSync(process.env.FONDO).toString('base64')}` : '';
// SIN_TEXTO=1: versión para dentro de la página, apaisada (1500×750), solo el personaje en el agua (Sandra, 2 ene 2027).
// La versión con texto sigue en los listados y al compartir.
const SIN_TEXTO = !!process.env.SIN_TEXTO;
const ALTO = SIN_TEXTO ? 750 : 1000;
const lista = JSON.parse(fs.readFileSync(entrada, 'utf8'));
fs.mkdirSync(salida, { recursive: true });

const raiz = process.cwd();
const b64 = (f) => fs.readFileSync(path.resolve(raiz, f)).toString('base64');
const fuente = (f) => `url(data:font/woff;base64,${b64(f)}) format('woff')`;
const icons = JSON.parse(fs.readFileSync(path.join(raiz, 'node_modules/@iconify-json/game-icons/icons.json'), 'utf8')).icons;
const icono = { radio: 'old-microphone', tv: 'tv', prensa: 'newspaper', directo: 'smartphone' };
const etiqueta = { radio: 'En la radio', tv: 'En televisión', prensa: 'En la prensa', directo: 'En directo' };
const img = (f) => `data:image/${f.endsWith('.png') ? 'png' : 'webp'};base64,${b64(f)}`;
const pj = (f) => (f.startsWith('/') ? f : 'public/assets/animals/' + f);
const ola = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 17.54' preserveAspectRatio='none' fill='%23fadeaa'><path d='M0 5.45Q10.33 3.07 16.42 2.15Q22.52 1.23 28.87 0.74Q35.23 0.24 42.12 0.12Q49.01 0 58.54 0.52Q68.08 1.04 89.54 3.97Q110.99 6.89 123.44 7.89Q135.89 8.9 145.83 9.06Q155.76 9.22 163.84 8.85Q171.92 8.48 179.07 7.74Q186.23 7.01 193.11 5.81L200 4.6L200 4.9Q190.99 7.17 183.31 8.43Q175.63 9.7 169.4 10.29Q163.18 10.88 154.7 11.23Q146.23 11.58 136.69 11.32Q127.15 11.06 120.79 10.58Q114.44 10.11 107.02 9.26Q99.6 8.42 83.18 5.98Q66.75 3.53 58.28 2.88Q49.8 2.24 42.78 2.14Q35.76 2.04 28.87 2.38Q21.99 2.71 16.29 3.31Q10.6 3.9 5.3 4.81L0 5.72Z'/></svg>")`;

// Mismo «peso visual» para todos: se escala según la superficie pintada
// (píxeles opacos), no según la caja; si no, los altos y delgados parecen
// enormes y los alargados diminutos.
const AREA = 140000; // px² de dibujo en la portada
const MAX_W = 580, MAX_H = 540;
// Ajuste a ojo, pedido por Sandra: el área sola no basta para todos
const AJUSTE = { 'alegria.webp': 1.25, 'dolphin.webp': 1.35, 'dina.webp': 0.75, 'bubli.webp': 0.85, 'lorena-gafas.webp': 1.12, 'tentaculus.webp': 1.2, 'tentaculus-tridente.webp': 1.35, 'bella2.webp': 1.3, 'don-erizo.webp': 0.85, 'nela.webp': 1.1 };
// Posición a ojo (Sandra, 1 dic 2026): Bella Azul más arriba, Tentáculus más a la izquierda
const MOVER = { 'nela.webp': { right: 80, bottom: 110 }, 'bella2.webp': { right: 70, bottom: 120 }, 'tentaculus-tridente.webp': { right: 170, bottom: 50 }, 'lorena-gafas.webp': { right: 160, bottom: 60 } };
// La burbuja grande, fuera del camino del personaje (Sandra, 2 dic 2026: con Lorena chocaba con su brazo).
// Una portada concreta puede llevar su propia posición en el JSON: "burbuja": { "left": …, "top": … }
const BURBUJA = { 'lorena-gafas.webp': { left: 880, top: 560 } };
const recorte = async (f) => {
  const buf = await sharp(path.resolve(raiz, pj(f))).trim().png().toBuffer();
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let opacos = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 40) opacos++; // las medusas son translúcidas: cuenta la silueta, no la opacidad
  let k = Math.sqrt(AREA / Math.max(opacos, 1));
  k = Math.min(k, MAX_W / info.width, MAX_H / info.height);
  k *= AJUSTE[path.basename(f)] ?? 1;
  k = Math.min(k, 720 / info.width, 600 / info.height);
  const w = Math.round(info.width * k), h = Math.round(info.height * k);
  const src = 'data:image/webp;base64,' + (await sharp(buf).resize(w, h).webp({ quality: 88 }).toBuffer()).toString('base64');
  return { src, w, h };
};

const htmlSinTexto = (pjSrc) => `<!doctype html><html><head><meta charset="utf-8"><style>
  *{margin:0;box-sizing:border-box} html,body{width:1500px;height:${ALTO}px;overflow:hidden}
  body{position:relative;background:${FONDO ? `url(${FONDO}) center/cover` : '#0b2056'}}
  .burbuja{position:absolute;opacity:.35}
  .pj{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);filter:drop-shadow(0 24px 40px rgba(6,15,44,.55))}
  </style></head><body>
  <img class="burbuja" src="${img('public/assets/burbuja.webp')}" style="left:210px;top:430px;width:120px">
  <img class="burbuja" src="${img('public/assets/burbuja.webp')}" style="left:330px;top:190px;width:60px">
  <img class="burbuja" src="${img('public/assets/burbuja.webp')}" style="left:1230px;top:140px;width:80px">
  ${pjSrc ? `<img class="pj" src="${pjSrc.src}" style="width:${pjSrc.w}px;height:${pjSrc.h}px">` : ''}
  </body></html>`;

const html = (e, pjSrc) => {
  const tit = e.destacado ? e.titular.replace(e.destacado, `<span class="d">${e.destacado}</span>`) : e.titular;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face{font-family:L;src:${fuente('node_modules/@fontsource/londrina-solid/files/londrina-solid-latin-900-normal.woff')};font-weight:900}
  @font-face{font-family:V;src:${fuente('node_modules/@fontsource/varela-round/files/varela-round-latin-400-normal.woff')}}
  *{margin:0;box-sizing:border-box} html,body{width:1500px;height:1000px;overflow:hidden}
  body{position:relative;font-family:V;color:#f8f8fc;background:${FONDO ? `radial-gradient(55% 45% at 0% 0%, rgba(6,18,56,.55), rgba(6,18,56,0) 70%), linear-gradient(90deg, rgba(6,18,56,.62) 0%, rgba(6,18,56,.30) 55%, rgba(6,18,56,0) 85%), url(${FONDO}) center/cover` : `
    radial-gradient(60% 70% at 78% 30%, rgba(100,170,210,.34), transparent 70%),
    radial-gradient(50% 50% at 10% 100%, rgba(250,222,170,.10), transparent 70%),
    linear-gradient(180deg,#0e2a6b 0%,#0b2056 55%,#061238 100%)`}}
  .burbuja{position:absolute;opacity:.35}
  .k{position:absolute;left:96px;top:96px;display:flex;align-items:center;gap:22px;font-family:L;font-weight:900;font-size:30px;letter-spacing:.32em;text-transform:uppercase;color:#fadeaa}
  .k svg{width:58px;height:58px;fill:#fadeaa}
  .k .l{width:70px;height:2px;background:#fadeaa}
  h1{position:absolute;left:96px;top:205px;width:880px;font-family:L;font-weight:900;font-size:${e.titular.length > 54 ? 82 : e.titular.length > 44 ? 92 : 108}px;line-height:.98;letter-spacing:-.01em;text-wrap:pretty}
  .d{display:inline-block;margin-top:.12em;white-space:nowrap;color:#fadeaa;background-image:${ola};background-repeat:no-repeat;background-position:0 100%;background-size:100% .36em;padding-bottom:.16em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
  .m{position:absolute;left:96px;bottom:110px;width:780px}
  .m .p{font-family:L;font-weight:900;font-size:46px;color:#64aad2}
  .m .c{margin-top:10px;font-size:32px;color:rgba(248,248,252,.85)}
  .pj{position:absolute;right:70px;bottom:50px;filter:drop-shadow(0 24px 40px rgba(6,15,44,.55))}
  .logo{position:absolute;right:70px;top:70px;height:120px}
  .f{position:absolute;right:96px;bottom:60px;font-family:L;font-weight:900;font-size:30px;letter-spacing:.2em;color:#fadeaa;opacity:.9}
  </style></head><body>
  <img class="burbuja" src="${img('public/assets/burbuja.webp')}" style="left:${(e.burbuja ?? BURBUJA[path.basename(e.personaje || '')] ?? { left: 1060 }).left}px;top:${(e.burbuja ?? BURBUJA[path.basename(e.personaje || '')] ?? { top: 420 }).top}px;width:120px">
  <img class="burbuja" src="${img('public/assets/burbuja.webp')}" style="left:1010px;top:250px;width:60px">
  <img class="burbuja" src="${img('public/assets/burbuja.webp')}" style="left:720px;top:60px;width:80px">
  <img class="logo" src="${img('public/assets/logo-borde.webp')}">
  ${e.personaje ? `<img class="pj" src="${pjSrc.src}" style="width:${pjSrc.w}px;height:${pjSrc.h}px${MOVER[path.basename(e.personaje)] ? `;right:${MOVER[path.basename(e.personaje)].right}px;bottom:${MOVER[path.basename(e.personaje)].bottom}px` : ''}">` : ''}
  <div class="k"><span class="l"></span><svg viewBox="0 0 512 512">${icons[icono[e.tipo]].body}</svg>${etiqueta[e.tipo]} · ${e.medio}</div>
  <h1>${tit}</h1>
  <div class="m">${e.programa ? `<div class="p">${e.programa}</div><div class="c">${e.con ? 'con ' + e.con + ' · ' : ''}${e.fecha}</div>` : e.con ? `<div class="p">con ${e.con}</div><div class="c">${e.fecha}</div>` : `<div class="c">${e.fecha}</div>`}</div>
  </body></html>`;
};

const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1500, height: ALTO } });
for (const e of lista) {
  const pjSrc = e.personaje ? await recorte(e.personaje) : '';
  await p.setContent(SIN_TEXTO ? htmlSinTexto(pjSrc) : html(e, pjSrc), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  // WebP Q82: se ve bien en pantalla, pero no sirve para reutilizar el dibujo
  await sharp(await p.screenshot()).webp({ quality: 82 }).toFile(path.join(salida, `${e.id}.webp`));
  console.log(e.id);
}
await b.close();
