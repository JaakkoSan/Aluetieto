// Ulkoisten lähteiden nauha. Tuodaan smoke.mjs:n ensimmäisenä, jotta kaikki haut kulkevat tämän kautta.
//
//   node test/smoke.mjs             toisto: vastaukset tiedostosta test/nauha.json.gz, ei verkkoa (pakollinen CI-testi)
//   node test/smoke.mjs --nauhoita  kuten toisto, mutta puuttuvat vastaukset haetaan ja lisätään nauhaan
//   node test/smoke.mjs --uusi      koko nauha nauhoitetaan alusta (myös ajan hetki)
//   node test/smoke.mjs --live      oikeat lähteet (ajastettu savutesti)
//
// Toistossa ja nauhoituksessa kello alkaa nauhan hetkestä, jotta päivämäärästä riippuvat haut pysyvät samoina.

import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";

const TIEDOSTO = new URL("./nauha.json.gz", import.meta.url);
export const TILA = ["live", "nauhoita", "uusi"].find((t) => process.argv.includes(`--${t}`)) ?? "toisto";

/** Lähteiden häiriöt tässä ajossa: "isäntä: syy" → lukumäärä. */
export const hairiot = new Map();
const merkitse = (url, syy) => {
  const avain = `${new URL(url).host}: ${syy}`;
  hairiot.set(avain, (hairiot.get(avain) ?? 0) + 1);
};

const nauha = TILA !== "uusi" && existsSync(TIEDOSTO) ? JSON.parse(gunzipSync(readFileSync(TIEDOSTO))) : { hetki: Date.now(), vastaukset: {} };
let muuttunut = false;

if (TILA !== "live") {
  const Aito = Date;
  const siirto = nauha.hetki - Aito.now();
  globalThis.Date = class extends Aito {
    constructor(...a) {
      super(...(a.length ? a : [Aito.now() + siirto]));
    }
    static now() {
      return Aito.now() + siirto;
    }
  };
}

// Isännät, joiden vastaukset saavat puuttua nauhasta, koska lähde on rikki: avoindata.suomi.fi (403) ja
// data.stat.fi (vanhentunut varmenne, liittimessä on vara). Muu puuttuva vastaus kaataa toiston, vaikka
// liitin selviäisi siitä varalla.
const SAA_PUUTTUA = new Set(["avoindata.suomi.fi", "data.stat.fi"]);

// Lähteiden pyyntörajat (StatFin noin 10 pyyntöä / 10 s, PRH vastaa 429): oikeat haut porrastetaan isäntäkohtaisesti.
const VALI_MS = { "pxdata.stat.fi": 1100, "avoindata.prh.fi": 1100 };
const vuoro = new Map();
async function porrasta(url) {
  const host = new URL(url).host;
  const vali = VALI_MS[host];
  if (!vali) return;
  const nyt = performance.now();
  const alku = Math.max(nyt, vuoro.get(host) ?? 0);
  vuoro.set(host, alku + vali);
  if (alku > nyt) await new Promise((r) => setTimeout(r, alku - nyt));
}

const aitoFetch = globalThis.fetch;
async function verkko(url, opts) {
  await porrasta(url);
  // Porrastuksen odotus ei saa kuluttaa kutsujan aikakatkaisua.
  const o = opts.signal ? { ...opts, signal: AbortSignal.timeout(15_000) } : opts;
  try {
    const res = await aitoFetch(url, o);
    if (res.status === 403 || res.status === 429 || res.status >= 500) merkitse(url, `HTTP ${res.status}`);
    return res;
  } catch (e) {
    merkitse(url, e?.name ?? "verkkovirhe");
    throw e;
  }
}

globalThis.fetch = async (input, opts = {}) => {
  const url = String(input?.url ?? input);
  if (TILA === "live") return verkko(url, opts);
  const avain = createHash("sha256").update(`${opts.method ?? "GET"} ${url} ${opts.body ?? ""}`).digest("hex").slice(0, 32);
  const v = nauha.vastaukset[avain];
  if (v) return new Response(v.body, { status: v.status, headers: v.type ? { "Content-Type": v.type } : {} });
  if (TILA === "toisto") {
    merkitse(url, "puuttuu nauhasta");
    if (!SAA_PUUTTUA.has(new URL(url).host)) process.exitCode = 1;
    return new Response("puuttuu nauhasta", { status: 418 });
  }
  const res = await verkko(url, opts);
  // Häiriöitä (403, 429, 5xx) ei nauhoiteta.
  if (!res.ok && res.status !== 404) return res;
  // Sähköpostiosoitteet (esim. palvelujen yhteystiedot) eivät kuulu repoon.
  const body = (await res.text()).replace(/[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}/gi, "osoite@example.invalid");
  const type = res.headers.get("content-type");
  nauha.vastaukset[avain] = { url: url.slice(0, 200), status: res.status, type, body };
  muuttunut = true;
  return new Response(body, { status: res.status, headers: type ? { "Content-Type": type } : {} });
};

process.on("exit", () => {
  if (muuttunut) writeFileSync(TIEDOSTO, gzipSync(JSON.stringify(nauha), { level: 9 }));
  if (hairiot.size) {
    console.log(`\nLähteiden häiriöt tässä ajossa:`);
    for (const [k, n] of hairiot) console.log(`  ${k} (${n} kpl)`);
  }
});
