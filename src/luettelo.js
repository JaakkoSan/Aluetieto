// Virheviestin luettelon rajaus. Runko 1.2.1 rajaa mallille näytettävän virheviestin 500 merkkiin, joten pitkä luettelo
// katkaistaan itse kokonaisen nimen kohdalta ja loppuun tulee ohje (muuten rajaus leikkaisi nimen kesken).
export const VIESTI_RAJA = 480;

/**
 * @param {string} otsikko  viestin alku (esim. "Etuuksia ei löytynyt. Etuudet:")
 * @param {string[]} nimet  luettelon kohdat
 * @param {string} ohje     loppuun lisättävä ohje, kun luettelo katkaistaan
 * @param {{rivit?: boolean}} [opts] rivit: true = rivi per kohta ("\n- nimi"), muuten pilkuilla eroteltu ("otsikko a, b, c.")
 */
export function rajattuLuettelo(otsikko, nimet, ohje, { rivit = true } = {}) {
  const loppu = (n) => `${rivit ? "\n" : " "}… (${n}/${nimet.length} näytetty) ${ohje}`;
  const kokonainen = rivit ? otsikko + nimet.map((n) => `\n- ${n}`).join("") : `${otsikko} ${nimet.join(", ")}.`;
  if (kokonainen.length <= VIESTI_RAJA) return kokonainen;
  let teksti = rivit ? otsikko : `${otsikko} `;
  let n = 0;
  for (const nimi of nimet) {
    const pala = rivit ? `\n- ${nimi}` : `${n ? ", " : ""}${nimi}`;
    if ((teksti + pala + loppu(n + 1)).length > VIESTI_RAJA) break;
    teksti += pala;
    n++;
  }
  return teksti + loppu(n);
}
