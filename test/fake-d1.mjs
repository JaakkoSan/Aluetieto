// Pieni D1-korvike Sotkanetin ja verotietojen kyselyille (vain testeissä tarvittavat SQL-muodot, keksittyä aineistoa).
const indicators = [
  { id: 1, title: "Alkoholin kulutus", organization: "THL", unit: "litraa/as.", range_start: 2018, range_end: 2023, data_updated: "2024-03-01T00:00:00Z", last_loaded: "2024-04-01T00:00:00Z", row_count: 40, pending_years: null, decimals: 2, description: "Kuvaus ".repeat(150), limits: "Rajoitus ".repeat(80) },
  { id: 2, title: "Alkoholikuolemat", organization: "Tilastokeskus", unit: null, range_start: null, range_end: null, data_updated: null, last_loaded: null, row_count: 0, pending_years: "[2020,2019]", decimals: null, description: null, limits: null },
  { id: 3, title: "Väestö", organization: null, unit: "kpl", range_start: 2019, range_end: 2023, data_updated: "2024-01-01", last_loaded: "2024-02-02", row_count: 10, pending_years: "[2022]", decimals: 0, description: "Lyhyt", limits: null },
];
const regions = [
  { id: 10, title: "Kotka", category: "KUNTA" },
  { id: 11, title: "Kymenlaakson hyvinvointialue", category: "HYVINVOINTIALUE" },
  { id: 99, title: "KOKO MAA", category: "MAA" },
];
const data = [
  { indicator: 1, gender: "total", region: 10, year: 2021, value: 7.123, abs_value: 1200 },
  { indicator: 1, gender: "total", region: 10, year: 2022, value: 7.5, abs_value: 7.5 },
  { indicator: 1, gender: "total", region: 11, year: 2022, value: null, abs_value: null },
  { indicator: 1, gender: "total", region: 99, year: 2021, value: 8.1, abs_value: null },
  { indicator: 1, gender: "total", region: 99, year: 2022, value: 8.2, abs_value: 40000 },
  { indicator: 3, gender: "total", region: 10, year: 2021, value: 50000, abs_value: 50000 },
];
const vero = [];
const nm = ["Alfa Oy", "Beta Oy", "Gamma Oyj", "Delta Ky", "Epsilon Oy"];
for (let i = 0; i < 60; i++) vero.push({ vuosi: 2023, ytunnus: `${1000000 + i}-${i % 10}`, nimi: `${nm[i % 5]} ${i}`, kunta_nro: i % 2 ? "285" : "091", kunta: i % 2 ? "Kotka" : "Helsinki", tulo: 100000 - i * 1000, verot: i % 7 === 0 ? 0 : 20000 - i * 100, palautus: i % 5 === 0 ? 300 : 0, jaannos: i % 11 === 0 ? 55 : null });
vero.push({ vuosi: 2022, ytunnus: "0112038-9", nimi: "Nokia Oyj", kunta_nro: "49", kunta: "Espoo", tulo: 123456789, verot: 23456789, palautus: 0, jaannos: 0 });
vero.push({ vuosi: 2023, ytunnus: "0112038-9", nimi: "Nokia Oyj", kunta_nro: "49", kunta: "Espoo", tulo: 223456789, verot: 33456789, palautus: 10, jaannos: 5 });
const muutos = [{ ytunnus: "0112038-9", vuosi: 2022, muutos: 1, tulo: 5, verot: 6, palautus: 0, jaannos: 0 }];

class Stmt {
  constructor(sql) { this.sql = sql; this.b = []; }
  bind(...b) { this.b = b; return this; }
  async all() { return { results: this._run(true) }; }
  async first() { const r = this._run(false); return r; }
  _run(all) {
    const s = this.sql.replace(/\s+/g, " ");
    if (/FROM indicators ORDER BY id/.test(s)) return indicators;
    if (/FROM indicators WHERE id = \?/.test(s)) return indicators.find((x) => x.id === this.b[0]) ?? null;
    if (/FROM indicators WHERE title LIKE/.test(s)) { const q = this.b[0].replace(/%/g, "").toLowerCase(); return indicators.filter((x) => x.title.toLowerCase().includes(q)); }
    if (/FROM regions WHERE title = \?/.test(s)) return regions.filter((r) => r.title.toLowerCase() === String(this.b[0]).toLowerCase());
    if (/FROM regions WHERE category = 'MAA'/.test(s)) return regions.find((r) => r.category === "MAA");
    if (/FROM data WHERE indicator/.test(s)) {
      const [ind, ...rest] = this.b;
      const hasY = /year IN/.test(s);
      const nr = (s.match(/region IN \(([^)]*)\)/)[1].match(/\?/g) ?? []).length;
      const rids = rest.slice(0, nr);
      const ys = hasY ? rest.slice(nr) : null;
      return data.filter((d) => d.indicator === ind && rids.includes(d.region) && (!ys || ys.includes(d.year))).sort((a, b) => a.region - b.region || a.year - b.year);
    }
    if (/FROM vero_files/.test(s)) return [{ vuosi: 2022, rows: 1, loaded_at: "x" }, { vuosi: 2023, rows: 61, loaded_at: "x" }];
    if (/FROM vero_muutos WHERE ytunnus/.test(s)) return muutos.filter((m) => m.ytunnus === this.b[0]);
    if (/FROM vero WHERE ytunnus = \?/.test(s)) return vero.filter((v) => v.ytunnus === this.b[0]).sort((a, b) => a.vuosi - b.vuosi);
    if (/SELECT kunta_nro, kunta FROM vero WHERE kunta/.test(s)) return vero.find((v) => v.kunta.toLowerCase() === String(this.b[0]).toLowerCase()) ?? null;
    if (/count\(\*\) AS n/.test(s)) {
      const [vuosi, ...r] = this.b; let rows = vero.filter((v) => v.vuosi === vuosi);
      let i = 0; if (/kunta_nro = \?/.test(s)) { const kn = r[i++]; rows = rows.filter((v) => v.kunta_nro === kn); }
      if (/nimi LIKE/.test(s)) { const q = r[i++].replace(/%/g, "").toLowerCase(); rows = rows.filter((v) => v.nimi.toLowerCase().includes(q)); }
      return { n: rows.length, verot: rows.reduce((a, v) => a + v.verot, 0), tulo: rows.reduce((a, v) => a + v.tulo, 0), maksajia: rows.filter((v) => v.verot > 0).length };
    }
    if (/FROM vero WHERE/.test(s)) {
      const [vuosi, ...r] = this.b; let rows = vero.filter((v) => v.vuosi === vuosi);
      let i = 0; if (/kunta_nro = \?/.test(s)) { const kn = r[i++]; rows = rows.filter((v) => v.kunta_nro === kn); }
      if (/nimi LIKE/.test(s)) { const q = r[i++].replace(/%/g, "").toLowerCase(); rows = rows.filter((v) => v.nimi.toLowerCase().includes(q)); }
      const [limit, offset] = r.slice(i); const col = /ORDER BY tulo/.test(s) ? "tulo" : "verot";
      return rows.sort((a, b) => b[col] - a[col] || a.nimi.localeCompare(b.nimi)).slice(offset, offset + limit);
    }
    throw new Error("fakedb: tuntematon SQL " + s);
  }
}
export const DB = { prepare: (sql) => new Stmt(sql) };
