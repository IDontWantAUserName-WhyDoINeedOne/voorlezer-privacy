// Maakt de privacypagina in vijf talen uit tekst.json: index.html (nl) en
// fr/, en/, de/, es/. Draai `node bouw.mjs` na elke wijziging aan tekst.json
// en commit de html mee. GitHub Pages toont de map zoals ze is.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Openbaar contactadres (een alias, zonder persoonlijke gegevens).
const CONTACT = "admin@willeware.com";

const TEKST = JSON.parse(readFileSync(new URL("./tekst.json", import.meta.url), "utf8"));
const TALEN = ["nl", "fr", "en", "de", "es"];
const TAALNAAM = { nl: "Nederlands", fr: "Français", en: "English", de: "Deutsch", es: "Español" };
const KORT = { nl: "Voorlezer", fr: "Lecteur", en: "Reader", de: "Vorleser", es: "Lector" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

for (const taal of TALEN) {
  const t = TEKST[taal];
  const terug = taal === "nl" ? "" : "../";
  const pad = (l) => (l === "nl" ? `${terug}./` : `${terug}${l}/`);
  const html = `<!doctype html>
<html lang="${taal}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(t.titel)}</title>
  <link rel="stylesheet" href="${terug}stijl.css">
${TALEN.map((l) => `  <link rel="alternate" hreflang="${l}" href="${pad(l)}">`).join("\n")}
</head>
<body>
  <header class="band">${esc(KORT[taal])}<span>.</span></header>
  <main>
    <nav class="talen" aria-label="${esc(t.talen)}">
${TALEN.map((l) => `      <a href="${pad(l)}" lang="${l}" hreflang="${l}"${l === taal ? ' aria-current="page"' : ""}>${TAALNAAM[l]}</a>`).join("\n")}
    </nav>
    <h1>${esc(t.h1)}</h1>
    <p>${esc(t.intro)}</p>
    <h2>${esc(t.verzamelt)}</h2>
    <p>${esc(t.niets)}</p>
    <h2>${esc(t.toestel)}</h2>
    <ul>
${t.punten.map(([kop, tekst]) => `      <li><b>${esc(kop)}</b> ${esc(tekst)}</li>`).join("\n")}
    </ul>
    <h2>${esc(t.toegang)}</h2>
    <p>${esc(t.toegangTekst)}</p>
    <h2>${esc(t.beheerd)}</h2>
    <p>${esc(t.beheerdTekst)}</p>
    <h2>${esc(t.wijziging)}</h2>
    <p>${esc(t.wijzigingTekst)}</p>
    <h2>${esc(t.contact)}</h2>
    <p>${esc(t.contactTekst)} <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>
    <p class="klein">${esc(t.datum)}</p>
  </main>
</body>
</html>
`;
  const map = taal === "nl" ? "." : taal;
  mkdirSync(map, { recursive: true });
  writeFileSync(`${map}/index.html`, html);
}
console.log("Klaar:", TALEN.join(", "));
