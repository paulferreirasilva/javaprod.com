// Génère index.html à partir de contenu.json : node build.mjs
import {readFileSync, writeFileSync} from 'node:fs';
const here = f => new URL(f, import.meta.url);
const esc = v => typeof v === 'string' ? v.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/ ([:;?!])/g, '\u00a0$1').replace(/'/g, '\u2019')
  : Array.isArray(v) ? v.map(esc) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, esc(x)])) : v;
const c = esc(JSON.parse(readFileSync(here('contenu.json'), 'utf8')));
const each = (l, f) => l.map(f).join('');

const icons = {
  java: '<path d="M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5"/>',
  data: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.300 8-3v-13M4 12c0 1.700 3.600 3 8 3s8-1.300 8-3"/>',
  kafka: '<path d="M3 6h11M3 12h6M3 18h11"/><circle cx="18" cy="6" r="2.500"/><circle cx="13" cy="12" r="2.500"/><circle cx="18" cy="18" r="2.500"/>',
  auto: '<path d="M20 11a8 8 0 0 0-14.500-3.500L3 10M3 4.500V10h5.500M4 13a8 8 0 0 0 14.500 3.500L21 14M21 19.500V14h-5.500"/>',
  cicd: '<circle cx="12" cy="12" r="9"/><path d="M8 12.300l2.800 2.800L16 9.500"/>'};
const icon = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${icons[k] || icons.java}</svg>`;
const li = x => `<li>${x.icone ? icon(x.icone) : ''}<h3>${x.titre}</h3><p>${x.texte}</p></li>`;
const list = (l, k) => `<ul class="${k}">${each(l, li)}</ul>`;
const nav = `<nav><a class="logo" href="#haut">${c.marque}</a><a href="#expertise">Expertise</a><a href="#missions">Missions</a><a href="#contact">Contact</a></nav>`;
const intro = `<h1>${c.titre}</h1><p class="lead">${c.intro}</p><div class="cta"><a class="btn" href="#contact">${c.bouton}</a><span>${c.nom}<br>${c.lieu}</span></div>`;
const refs = c.references.length ? `<section><h2>${c.references_titre}</h2>${list(c.references, 'three')}</section>` : '';
const contact = `<section id="contact"><div><h2>${c.contact_titre}</h2><p>${c.contact_texte}</p></div>
<div class="write"><a class="btn" href="mailto:${c.email}">${c.contact_bouton}</a><p class="addr"><span id="mail">${c.email}</span><button id="copy" type="button">Copier</button></p>${c.telephone ? `<p><a href="tel:${c.telephone.replace(/\s/g, '')}">${c.telephone}</a></p>` : ''}${c.linkedin ? `<p><a href="${c.linkedin}">LinkedIn</a></p>` : ''}</div></section>`;
const footer = `<footer><details><summary>Mentions légales</summary>${each(c.mentions_legales, x => `<p>${x}</p>`)}</details></footer>`;
const script = `<script>{const b=document.getElementById('copy'),m=document.getElementById('mail');b.onclick=async()=>{try{await navigator.clipboard.writeText(m.textContent);b.textContent='Copié'}catch{getSelection().selectAllChildren(m);b.textContent='Sélectionné'}setTimeout(()=>b.textContent='Copier',1800)}}</script>`;

const page = (font, file, css, body) => `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>${c.marque}, ${c.metier}</title>
<meta name="description" content="${c.nom}, ${c.metier}. ${c.intro}">
<meta name="claude:search" content="Site d'une page d'un tech lead Java freelance : expertises Java, data, Kafka, automatisation et CI/CD, types de mission et contact. Fond blanc, texte sombre et faisceau de lignes bleues à angles arrondis. Autres noms : site vitrine, portfolio freelance, landing page.">
<link rel="canonical" href="https://javaprod.com/"><meta property="og:title" content="${c.titre}"><meta property="og:description" content="${c.intro}"><meta property="og:url" content="https://javaprod.com/"><meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230e1424'/%3E%3Cpath d='M9 6v5a6 6 0 0 0 6 6h2a6 6 0 0 1 6 6v3' fill='none' stroke='%237f9bff' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E">
<meta name="viewport" content="width=device-width,initial-scale=1"><style>
@font-face{font-family:"${font}";font-weight:200 900;font-display:swap;src:url(fonts/${file}-latin-wght-normal.woff2) format("woff2")}
:root{--ink:#0e1424;--soft:#566079;--line:#e4e8f0;--tint:#f6f8fc;--blue:#3b63f3;--g:max(24px,calc((100vw - 1120px)/2))}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth}
body{margin:0;color-scheme:light;background:#fff;color:var(--ink);font:400 17px/1.6 "${font}",system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-x:clip}
h1,h2,h3,p,ul{margin:0;padding:0}ul{list-style:none}a{color:inherit}
h1,h2{font-weight:500;letter-spacing:-.035em;text-wrap:balance}h1{font-size:clamp(40px,5.4vw,64px);line-height:1.06}h2{font-size:clamp(28px,3.2vw,38px);line-height:1.15}
h3{font-size:18px;font-weight:600;line-height:1.35;letter-spacing:-.01em}li p,#contact p{color:var(--soft)}li p{font-size:16px;margin-top:6px}
nav{position:relative;z-index:2;display:flex;align-items:center;gap:32px;height:76px;padding-inline:var(--g);font-size:16px}
nav a{min-height:44px;display:inline-flex;align-items:center;text-decoration:none;color:var(--soft)}nav a:hover{color:var(--ink)}nav .logo{margin-right:auto;color:var(--ink);font-weight:600;font-size:19px;letter-spacing:-.02em}
.lead{font-size:20px;line-height:1.5;color:var(--soft);max-width:29em;margin-top:22px;text-wrap:pretty}
.cta{display:flex;flex-wrap:wrap;align-items:center;gap:16px 22px;margin-top:34px}.cta span{font-size:15px;line-height:1.4;color:var(--soft)}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:10px;background:var(--ink);color:#fff;font-size:16px;font-weight:500;text-decoration:none;transition:background .15s}.btn:hover{background:#2b3550}
section{padding:clamp(64px,8vw,112px) var(--g)}
.ic{display:block;width:26px;height:26px;margin-bottom:18px;fill:none;stroke:var(--blue);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.three{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:32px 48px;margin-top:40px}
#contact{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:32px 64px}#contact h2+p{margin-top:12px}
.write{display:grid;gap:12px;justify-items:start}.addr{display:flex;align-items:center;gap:6px;font-size:16px}
#copy{min-height:44px;padding:0 10px;border:0;background:none;color:var(--ink);font:500 15px "${font}",system-ui,sans-serif;text-decoration:underline;text-decoration-color:#b9c2d6;text-underline-offset:4px;cursor:pointer}#copy:hover{text-decoration-color:currentColor}
footer{padding:14px var(--g);border-top:1px solid var(--line);font-size:15px;color:var(--soft)}summary{min-height:44px;display:inline-flex;align-items:center;cursor:pointer}summary:hover{color:var(--ink)}details p{max-width:50em;margin:0 0 10px}
:focus-visible{outline:2px solid var(--blue);outline-offset:3px;border-radius:4px}
@media(max-width:480px){nav{gap:16px}nav a{font-size:15px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.mv{display:none}}
${css}</style></head><body id="haut">
${nav}
<main>${body}${contact}</main>${footer}${script}
</body></html>
`;

/* Lignes parallèles à angles arrondis */
const N = 11, g = 17, R = 250, yb = 380, x0 = 30;
const way = i => `M${x0 + i * g} -20V${yb - R}A${R - i * g} ${R - i * g} 0 0 0 ${x0 + R} ${yb - i * g}H400A${70 + i * g} ${70 + i * g} 0 0 1 ${470 + i * g} ${yb + 70}V660`;
const html = page('Geist', 'geist', `
.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding-block:0;margin-top:-76px}.hero>div{padding-block:120px 72px}
.way{display:block;width:100%;height:640px;overflow:visible}.way path{fill:none;stroke:#cdd8f5;stroke-width:1.5}.way .on{stroke:var(--blue)}.way circle{fill:var(--blue)}
.two{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:32px 48px}.two h2{position:sticky;top:40px;align-self:start}
.rows li{display:grid;grid-template-columns:44px minmax(0,2fr) minmax(0,4fr);padding:24px 0;border-top:1px solid var(--line)}.rows li:last-child{border-bottom:1px solid var(--line)}.rows .ic{margin:0}.rows p{margin:0}
#missions{background:var(--tint)}
@media(max-width:860px){.hero,.two{grid-template-columns:minmax(0,1fr)}.hero{margin-top:0;gap:0}.hero>div{padding-block:36px 24px}.way{height:300px}.two h2{position:static}}
@media(max-width:560px){.rows li{grid-template-columns:44px minmax(0,1fr)}.rows p{grid-column:2;margin-top:6px}}`,
`<section class="hero"><div>${intro}</div><svg class="way" viewBox="0 0 680 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${Array.from({length: N}, (_, i) => `<path ${[2, 6, 9].includes(i) ? 'class="on" ' : ''}d="${way(i)}"/>`).join('')}${[[2, 9, 4], [6, 12, 7], [9, 10, 1]].map(([i, d, b]) => `<circle class="mv" r="5"><animateMotion dur="${d}s" begin="-${b}s" repeatCount="indefinite" path="${way(i)}"/></circle>`).join('')}<defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#fff"/></linearGradient></defs><rect x="-60" y="500" width="820" height="170" fill="url(#f)"/></svg></section>
<section id="expertise" class="two" style="padding-top:clamp(48px,6vw,80px)"><h2>${c.expertises_titre}</h2>${list(c.expertises, 'rows')}</section>
<section id="missions"><h2>${c.missions_titre}</h2>${list(c.missions, 'three')}</section>${refs}`);

writeFileSync(here('index.html'), html);
