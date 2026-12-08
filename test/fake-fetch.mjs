// Keksityt vastaukset Kelan avoimelle datalle, hyvinvointialueiden luokitusavaimelle ja geokoodaukselle (ei oikeaa dataa, ei verkkoa).
// Asennus korvaa globalThis.fetchin vain näille osoitteille; muut pyynnöt menevät eteenpäin.

export function asennaVerkkovaletta() {
const real = globalThis.fetch;
const kunnat = [["285","Kotka"],["286","Kouvola"],["075","Hamina"],["624","Pyhtää"],["489","Miehikkälä"],["785","Virolahti"],["091","Helsinki"],["049","Espoo"]];
const hvaMap = [["285","HVA06","Kymenlaakso"],["286","HVA06","Kymenlaakso"],["075","HVA06","Kymenlaakso"],["624","HVA06","Kymenlaakso"],["489","HVA06","Kymenlaakso"],["785","HVA06","Kymenlaakso"],["091","HVA01","Helsinki"],["049","HVA02","Länsi-Uusimaa"]];
const ETUUDET = ["Lapsilisä","Yleinen asumistuki","Työttömyysturva","Sairauspäiväraha","Opintotuki","Perustoimeentulotuki","Kansaneläke","Elatustuki"];
const h = (s) => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 100003, 7);
const json = (o) => new Response(JSON.stringify(o), { status: 200, headers: { "Content-Type": "application/json" } });
function rowsFor(q) {
  const area = (q.match(/kunta_nro (?:= '(\d+)'|IN \(([^)]*)\))/) || []);
  const areaKey = area[0] || "";
  const m = (name) => h(areaKey + name);
  if (/SELECT max\(vuosikuukausi\)/.test(q)) return [{ m: /RES_V/.test(q) ? 202509 : 202510 }];
  if (/SELECT DISTINCT kunta_nro/.test(q)) return kunnat.map(([n, k]) => ({ kunta_nro: n, kunta_nimi: k })).concat([{ kunta_nro: "000", kunta_nimi: "Koko maa" }]);
  if (/SELECT DISTINCT etuus FROM/.test(q)) return ETUUDET.map((etuus) => ({ etuus }));
  if (/GROUP BY etuus$/.test(q) && /sum\(saaja_laskenta_lkm\)/.test(q)) return ETUUDET.map((e, i) => ({ etuus: e, saajat: i === 7 ? 0 : m(e) % 5000 + 10, eur: i === 7 ? 1234.5 : (m(e) % 90000) * 3.17, s_l: i % 3 === 0 ? 0 : m(e) % 4000 + 5, e_l: (m(e) % 80000) * 2.3 }));
  if (/GROUP BY vuosikuukausi/.test(q)) {
    const b = q.match(/BETWEEN (\d+) AND (\d+)/); let ym = +b[1]; const to = +b[2]; const out = [];
    while (ym <= to) { out.push({ ym, saajat: m("s" + ym) % 3000 + 1, eur: (m("e" + ym) % 70000) * 1.7, s_l: m("l" + ym) % 2000, e_l: (m("k" + ym) % 50000) * 1.1 }); ym = ym % 100 === 12 ? ym + 89 : ym + 1; }
    return out;
  }
  if (/GROUP BY etuus, etuustaso/.test(q)) return ["Vammaistuki alle 16-vuotiaat", "Eläkettä saavan hoitotuki"].flatMap((e) => ["Perus", "Korotettu", "Ylin", "Yhteensä"].map((t) => ({ etuus: e, etuustaso: t, saajat: m(e + t) % 900 + 3, eur: (m(e + t + "x") % 50000) * 2.2 })));
  if (/GROUP BY etuus, ikaryhma/.test(q)) return ["Vammaistuki alle 16-vuotiaat", "Eläkettä saavan hoitotuki"].flatMap((e) => ["0-6", "7-15", "16-64", "65+"].map((t) => ({ etuus: e, ikaryhma: t, saajat: m(e + t) % 700 + 1, eur: (m(e + t + "y") % 40000) * 1.9 })));
  if (/GROUP BY etuus, sukupuoli/.test(q)) return ["Vammaistuki alle 16-vuotiaat", "Eläkettä saavan hoitotuki"].flatMap((e) => ["Mies", "Nainen", "Tuntematon"].map((t) => ({ etuus: e, sukupuoli: t, saajat: m(e + t) % 800 + 0, eur: (m(e + t + "z") % 40000) * 1.4 })));
  if (/GROUP BY etuus, sairauspaaryhma/.test(q)) return ["Vammaistuki alle 16-vuotiaat"].flatMap((e) => ["Mielenterveys", "Tuki- ja liikuntaelin", "Hermosto"].map((t) => ({ etuus: e, sairauspaaryhma: t, saajat: m(e + t) % 300 + 2, eur: (m(e + t + "w") % 30000) * 1.3 })));
  throw new Error("mock: tuntematon kysely " + q);
}
globalThis.fetch = async (url, opts) => {
  const u = String(url);
  if (u.includes("avoindata.suomi.fi/data/api/3/action/package_show")) {
    if (u.includes("vammaistukien")) return json({ success: true, result: { resources: [2025, 2026].map((y) => ({ id: "RES_V" + y, name: `data_${y}.csv`, format: "CSV", datastore_active: true, last_modified: "2026-01-01" })) } });
    return json({ success: true, result: { resources: [{ id: "RES_E", format: "CSV", datastore_active: true, last_modified: "2026-01-01" }] } });
  }
  if (u.includes("datastore_search_sql")) {
    const q = decodeURIComponent(u.split("sql=")[1]);
    return json({ success: true, result: { records: rowsFor(q) } });
  }
  if (u.includes("maakunta_1_")) return json([["285","08"],["286","08"],["075","08"],["091","01"],["049","01"]].map(([k, t]) => ({ sourceItem: { code: k }, targetItem: { code: t } })));
  if (u.includes("correspondenceTables")) return json(hvaMap.map(([k, c, n]) => ({ sourceItem: { code: k }, targetItem: { code: c, classificationItemNames: [{ lang: "fi", name: n }] } })));
  if (u.includes("geocoding/v2/pelias")) {
    const t = decodeURIComponent(u.match(/text=([^&]*)/)[1]);
    if (/ei-ole/.test(t)) return json({ features: [] });
    const f = (i, src) => ({ geometry: { coordinates: [24.9 + i / 100, 60.1 + i / 100] }, properties: { label: `${t} ${i}`, source: src, "label:municipality": "Helsinki", municipality: "091", postinumero: i ? "00100" : null } });
    return json({ features: [f(0, "addresses"), f(1, "interpolated-road-addresses"), f(2, "geographic-names")] });
  }
  return real(url, opts);
};
return () => { globalThis.fetch = real; };
}
