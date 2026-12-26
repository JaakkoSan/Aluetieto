# aluetieto-mcp

Claude-liitin (MCP-palvelin), joka yhdistää PRH:n YTJ-yritystiedot, Tilastokeskuksen Paavo-väestötiedot ja THL:n Sotkanet-indikaattorit. Lisäksi yritysten taloustiedot (PRH:n digitaaliset tilinpäätökset ja Verohallinnon yhteisöverotiedot), kuluttajahinta- ja elinkustannusindeksi, indeksitarkistuslaskuri sekä korkolain viitekorko, viivästyskorot ja EKP:n ohjauskorot. Tarkoitettu aluetarkistuksiin: montako saman toimialan yritystä alueella on suhteessa asukkaisiin tai kohderyhmään. Toimii Cloudflare Workerina, ei tallenna mitään eikä tarvitse API-avaimia.

## Työkalut

| Työkalu | Mitä tekee |
|---|---|
| `etsi_toimiala` | TOL 2025 -toimialakoodit nimen osalla tai koodilla (luokitus mukana koodissa) |
| `hae_yrityksia` | YTJ-haku toimialan, postinumeron, postitoimipaikan, nimen, yritysmuodon tai rekisteröintipäivän mukaan |
| `yrityksen_tiedot` | Yhden yrityksen tiedot y-tunnuksella: nimet, toimiala, osoite, rekisterit (ALV, ennakkoperintä, työnantaja), tila |
| `alueen_vaesto` | Paavo: asukkaat, naiset, ikäryhmät (0–17, 18–64, 65+, 75+), keski-ikä ja mediaanitulo postinumeroittain tai kunnittain |
| `aluetarkistus` | Yritykset toimialalla vs. asukkaat tai kohderyhmä postinumeroittain, asukasta per yritys |
| `toimipaikat_maakunnittain` | Tilastokeskuksen toimipaikkatilasto (myös toiminimet) maakunnittain, TOL 2008 |
| `sote_indikaattorit` | Ladatut Sotkanet-indikaattorit (kotihoito, ikääntyneiden palvelut, ikärakenne, väestöennusteet) |
| `sote_tilasto` | Indikaattorin arvot kunnittain, hyvinvointialueittain tai maakunnittain, 6 viimeisintä vuotta, vertailuna koko maa |
| `hintaindeksi` | Kuluttajahintaindeksin (perusvuosi valittavissa) tai elinkustannusindeksin (1951:10=100) pisteluvut ja vuosimuutos kuukausittain |
| `indeksitarkistus` | Indeksitarkistus kahden kuukauden tai vuosikeskiarvon välillä: muutosprosentti, kerroin ja tarkistettu summa (esim. vuokra) |
| `yrityksen_talous` | PRH:n digitaalinen tilinpäätös (tuloslaskelma ja tase, vertailuvuosi) ja Verohallinnon julkiset verotiedot vuosittain Y-tunnuksella tai nimellä |
| `yhteisoverot` | Kunnan tai koko maan yhteisöt maksuunpantujen verojen tai verotettavan tulon mukaan, nimen osalla rajattuna, yhteissummat |
| `hae_tilastoja` | Tilastokeskuksen StatFin-taulukoiden haku hakusanalla (taulukon tunnus, otsikko, päivitys) |
| `tilaston_rakenne` | StatFin-taulukon muuttujat ja arvot (koodi ja teksti), aikamuuttujan alku ja loppu |
| `tilasto` | Luvut StatFin-taulukosta valinnoilla (muuttuja ja arvot koodeina tai teksteinä, "viimeiset N"), enintään 3 000 solua |
| `avoimet_tyopaikat` | Avoimet työpaikat ammatin (nimi tai AML 2010 -koodi) ja maakunnan mukaan KEHA-keskuksen työnvälitystilastosta: kuukausisarja, muutos vuodentakaisesta, maakuntien järjestys, työnantajan sektori, valinnaisesti työnhakijat; kunta ohjataan maakuntaan ja kunnan kaikki avoimet paikat lisätään |
| `hae_julkisia_palveluja` | Kunnan tai hyvinvointialueen julkiset palvelut Suomi.fi-palvelutietovarannosta nimen sanalla |
| `julkinen_palvelu` | Palvelun kuvaus, kenelle ja miten haetaan, maksut, palveluseteli, lainsäädäntö ja asiointikanavat (puhelin, osoite, aukiolo) |
| `kaupparekisteri_ilmoitukset` | PRH:n kaupparekisterin rekisteröidyt ilmoitukset: yrityksen ilmoitushistoria Y-tunnuksella, tai haku asian (uudet yritykset, konkurssi, selvitystila, saneeraus, poistouhka, hallitus ym.), postitoimipaikan, nimen, yritysmuodon, toimialan ja aikavälin mukaan |
| `asiakastarkistus` | Yrityksen julkiset taustatiedot yhteen: tila ja tilanne, ikä, rekisterit, kaupparekisterin konkurssi-, saneeraus-, selvitystila- ja poistomerkinnät, viimeisin tilinpäätös, tilinpäätöksen avainluvut, yhteisöverot ja havainnot (ei maksuhäiriöitä eikä luottoluokitusta) |
| `saavutettavuusalue` | Asukkaat (sukupuoli, ikäryhmät) säteen sisällä pisteestä 1 km väestöruuduista, postinumeroalueet osuuksineen, valinnaisesti toimialan yritykset ja asukasta per yritys |
| `korot` | Korkolain viitekorko ja viivästyskorot (4 ja 4 a §) annettuna päivänä, EKP:n ohjauskorot, viitekorkojen historia vuodesta 2009 |
| `tulevat_paivat` | Markkinointikalenteri aikavälille: pyhä- ja juhlapäivät, aatot, liputuspäivät, kaupalliset sesongit, kesäaika, YK:n ja WHO:n sekä suomalaisten järjestöjen teemapäivät, valinnaisesti kunnan koululomat ja kampanjan aloituspäivä; jokaisella rivillä sääntö, lähde ja tarkistuspäivä |
| `koululomat` | Kunnan peruskoulujen työ- ja loma-ajat lukuvuodelta (nyt OPH:n luettelon 21 kaupunkia 2026–2027) ja valtakunnalliset säännöt |
| `toimipaikat_maakunnittain` | `tila`, `vuosi`, `toimialat` |
| `sote_indikaattorit` | `tila`, `hakusana`, `yhteensa`, `indikaattorit` |
| `sote_tilasto` | `tila`, `ehdokkaat`, `indikaattori`, `vuodet`, `alueet`, `lataus_kesken`, `aiemmin_ladattua`, `puuttuvat_alueet` |
| `yrityksen_talous` | `y_tunnus`, `nimi`, `tilinpaatos`, `verotiedot`, `lahteet` |
| `yhteisoverot` | `tila`, `vuosi`, `alue`, `kunta_rajaus`, `hakusana`, `yhteisoja`, `veroa_maksaneita`, `verot_yhteensa`, `tulo_yhteensa`, `jarjestys`, `sivu`, `sivuja`, `seuraava`, `yhteisot` |
| `tilaston_rakenne` | `taulukko`, `otsikko`, `muuttujat`, `esimerkkimuuttuja` |
| `julkinen_palvelu` | `tunniste`, `nimi`, `organisaatiot`, `rahoitus`, `maksullisuus`, `alue`, `palveluseteli`, `tiivistelma`, `kuvaus`, `edellytykset`, `ohje`, `maksut`, `maaraika`, `kasittelyaika`, `voimassaolo`, `lainsaadanto`, `kanavat`, `kanavia_yhteensa`, `paivitetty` |
| `kaupparekisteri_ilmoitukset` | `haku`, `tila`, `y_tunnus`, `yritys`, `rajaus`, `ilmoituksia_yhteensa`, `ilmoitukset`, `kriteerit`, `yhteensa`, `sivu`, `sivuja`, `seuraava`, `toimialahaku`, `yrityksia_listassa`, `yritykset`, `katkaistu`, `naytetty` |
| `saavutettavuusalue` | `keskipiste`, `sade_km`, `kohderyhma`, `asukkaat`, `postinumeroalueet`, `postinumeroalueita_yhteensa`, `yritykset`, `geokoodattu`, `lahteet` |
| `asiakastarkistus` | `tila`, `y_tunnus`, `nimi`, `perustiedot`, `kaupparekisteri`, `talous`, `havainnot` |
| `osoitteen_sijainti` | `osoite`, `tila`, `osumat` (`selite`, `leveysaste`, `pituusaste`, `postinumero`, `kunta`, `lahde`) |
| `kela_etuudet` | `tyyppi` (yhteenveto tai sarja), `etuus`, `alue`, `jakso`, `etuudet`, `kuukaudet`, `maksettu_yhteensa`, `viimeisin_kuukausi` |
| `kela_vammaistuet` | `alue`, `kuukausi`, `tuen_tasot`, `sukupuolet`, `ikaryhmat`, `sairausryhmat` |
| `hae_tutkintoja` | `hakusana`, `tyyppi`, `voimassaolo`, `yhteensa`, `sivu`, `sivuja`, `seuraava`, `tutkinnot` |
| `tutkinnon_peruste` | `peruste`, `muodostuminen`, `maarays_pdf`, `linkit`, `huomautukset` |
| `tutkinnon_osaaminen` | `tila` (luettelo tai osa), `peruste`, `yksikko`, `hakusanalla_rajattu`, `osia_yhteensa`, `tutkinnon_osat`, `tutkinnon_osa`, `haku`, `arviointi_pyydetty`, `sisalto` (`otsikko`, `rivit`), `katkaistu`, `linkit`, `huomautukset` |
| `avoimet_tyopaikat` | `ammatit`, `alue`, `uusin_kuukausi`, `vuotta_aiempi_kuukausi`, `paivitetty`, `kuukausia`, `vertailu`, `tulokset` (uusin, vuotta_aiemmin, muutos, hakijat, kuukaudet, keskiarvo, maakunnat), `sektori`, `kunta`, `huomautukset` |

## Tärkeä rajoitus

YTJ:n avoimessa datassa ovat vain kaupparekisteriin merkityt yhteisöt (oy, ky, ay, osuuskunta ym.). Toiminimet puuttuvat, joten aluetarkistuksen yritysmäärä on alaraja. Esimerkiksi Kotkassa YTJ:ssä on 21 toimivaa kampaamo- ja kauneudenhoitoalan yhteisöä, kun Tilastokeskuksen mukaan koko Kymenlaaksossa on 835 toimipaikkaa toimialalla 96 (muut henkilökohtaiset palvelut, toiminimet mukaan lukien). Kokonaiskuvaan kannattaa käyttää rinnalla `toimipaikat_maakunnittain`-työkalua.

## Lähteet ja rajapinnat

- YTJ: `https://avoindata.prh.fi/opendata-ytj-api/v3/companies` (Patentti- ja rekisterihallitus). PRH:n ehto: alkuperäinen lähde mainitaan, eikä palvelussa käytetä PRH:n tai YTJ:n logoa tai ulkoasua.
- Paavo: `https://pxdata.stat.fi/PxWeb/api/v1/fi/Postinumeroalueittainen_avoin_tieto/uusin` (Tilastokeskus, CC BY 4.0). Taulukot haetaan otsikon perusteella, koska tunnukset vaihtuvat vuosittain.
- Toimipaikat: `https://pxdata.stat.fi/PxWeb/api/v1/fi/StatFin/alyr/13ww.px` (Tilastokeskus, CC BY 4.0).
- Hintaindeksit: `https://pxdata.stat.fi/PxWeb/api/v1/fi/StatFin/khi` (Tilastokeskus, CC BY 4.0): kuukausitaulukot 11xs (kuluttajahintaindeksi, kaikki perusvuodet) ja 11xl (elinkustannusindeksi 1951:10=100), vuosikeskiarvot 11xt ja 11xm, virallinen vuosimuutos 122p.
- EKP:n ohjauskorot: `https://data-api.ecb.europa.eu/service/data/FM/B.U2.EUR.4F.KR.{MRR_FR,DFR,MLFR}.LEV` (muutospäivät). EKP:n tilastojen uudelleenkäyttö on maksutonta, kun lähde mainitaan ("Source: ECB statistics") eikä tietoja muuteta. Euribor ei ole mukana: EKP:n Euribor-sarjat ovat Refinitivin toimittamaa kolmannen osapuolen dataa, jonka uudelleenkäyttö vaatii tuottajan luvan.
- Viitekorko lasketaan korkolain (633/1982) 12 §:n mukaan: EKP:n perusrahoitusoperaatioiden viimeisin korko ennen puolivuotiskauden ensimmäistä päivää pyöristettynä ylöspäin puoleen prosenttiyksikköön. Viivästyskorko on viitekorko + 7 (4 §) ja kaupallisissa sopimuksissa + 8 prosenttiyksikköä (4 a §). Laskenta alkaa vuodesta 2009, koska perusrahoitusoperaatiot olivat 2000–2008 vaihtuvakorkoisia. Suomen Pankki julkaisee virallisen viitekoron; laskettu arvo tarkistettiin sen tiedotteesta kaudelle 1.7.–31.12.2026 (2,5 %).
- Digitaaliset tilinpäätökset: `https://avoindata.prh.fi/opendata-xbrl-api/v3` (PRH, CC BY 4.0; kuvaus `/schema?lang=fi`). Tilikaudet `/financials?businessId=`, tilinpäätös XBRL-muodossa `/financial?businessId=&financialDate=`. Mukana vain iXBRL-muodossa ilmoitetut tilinpäätökset (tilikaudelta, joka päättyi 31.12.2025, 11 925 yritystä). Erien nimet SBR-taksonomiasta (Valtiokonttori, SBR-DPM-2026-06-02, avoindata.fi, CC BY 4.0), `src/sbrLabels.js`. Etumerkkikäytäntö vaihtelee ilmoittajittain, joten se päätellään tilinpäätöskohtaisesti (kulut positiivisina, rahoituserien netto tarkistetaan laskentakaavasta).
- Yhteisöjen verotiedot: Verohallinnon avoin data (`https://www.vero.fi/avoindata`, CC BY 4.0), yhteisöjen tuloverotuksen julkiset tiedot vuodesta 2020 ja muutosverotustiedot vuodesta 2022. CSV-tiedostot (n. 27 Mt, 380 000 riviä vuodessa) ladataan D1-kantaan: ajastettu tehtävä tarkistaa sivun linkit vuorokauden välein ja lataa uuden tai muuttuneen tiedoston (ETag, Last-Modified) virtana. Kanta on sama `aluetieto-sotkanet` (EU-lainkäyttöalue), taulut `vero`, `vero_muutos` ja `vero_files`.
- StatFin: `https://pxdata.stat.fi/PxWeb/api/v1/fi/StatFin` (Tilastokeskus, CC BY 4.0). Haku `?query=`, rakenne GET ja kysely POST (json-stat2) osoitteeseen `/{alue}/{taulukko}.px`. Valitsematta jätetty aikamuuttuja saa viimeisimmän arvon, eliminoitava muuttuja jätetään pois (yhteensä) ja muu muuttuja ensimmäisen arvon; oletukset kerrotaan tulosteessa. Välimuisti 1 vrk.
- Työnvälitystilasto: KEHA-keskus, StatFin `tyonv` (Tilastokeskus, CC BY 4.0, https://stat.fi/tilasto/tyonv). Taulukot 12tu (avoimet työpaikat ja työnhakijat ammattiryhmittäin maakunnittain kuukauden aikana), 12uz (avoimet työpaikat työnantajan sektorin mukaan, tammi-kesäkuu, kahden numeron ammattiluokat) ja 12r5 (kunnan kaikki avoimet työpaikat). Kunnan maakunta Tilastokeskuksen luokitusavaimesta (kunta_1_{vuosi}0101#maakunta_1_{vuosi}0101). Tilasto kattaa vain TE-palveluihin (Työmarkkinatorille) ilmoitetut paikat; pienet luvut ovat salassa ("..."). Välimuisti 1 vrk.
- Palvelutietovaranto: `https://api.palvelutietovaranto.suomi.fi/api/v11` (Digi- ja väestötietovirasto; avoin lukurajapinta, avoindata.fi: CC0 1.0). Alueen palvelut `/Service/area/{Municipality|WellbeingServiceCounties}/code/{koodi}`, palvelu `/Service/{id}`, kanavat `/ServiceChannel/list?guids=`. Rajapinnassa ei ole tekstihakua, joten palvelut haetaan alueen mukaan ja rajataan nimellä. Mukana on myös yritysten markkinaehtoisia palveluja. Välimuisti 1 vrk.
- Toimialaluokitus TOL 2025: `src/tol2025.js`, generoitu Tilastokeskuksen luokituspalvelusta.
- Välimuisti: YTJ 12 h, Paavon metatiedot 1 vrk, tilastokyselyt 7 vrk (Cloudflaren Cache API).

- Kaupparekisterin ilmoitukset: `https://avoindata.prh.fi/opendata-registerednotices-api/v3` (PRH, CC BY 4.0; kuvaus `/schema?lang=fi`). Yritys `/{y-tunnus}`, haku `/?entryCode=&location=&name=&companyForm=&noticeRegistrationType=&noticeRegistrationDateStart=&noticeRegistrationDateEnd=&page=` (50 yritystä sivulla). Ilmoituksesta tulevat päivä, diaarinumero, tyyppi ja rekisteröityjen asioiden koodit, ei tekstiä. Koodien otsikot (koodisto EC, 243 koodia) ovat tiedostossa `src/krekCodes.js`. Koko maan haku pelkällä aikavälillä tai ilmoitustyypillä aikakatkaistaan (504), joten koko maan haku vaatii rekisterimerkinnän koodin. Uudet yritykset = merkintä PERUS perusilmoituksella (U). Toimialaa ei voi rajata rajapinnassa; se suodatetaan enintään 10 sivusta. Rajapinta toistaa saman ilmoituksen useana rivinä, joten rivit yhdistetään diaarinumeron mukaan. Välimuisti 6 h.

- Saavutettavuusalue: Tilastokeskuksen WFS `geo.stat.fi/geoserver` (CC BY 4.0): väestöruutujen keskipisteet `vaestoruutu:vaki2025_1km_kp` (asukkaat, sukupuoli, ikäryhmät; alle 10 asukkaan ruuduissa jakaumat salattu) ja postinumeroalueet `postialue:pno_tilasto_2026` (rajat ja asukasluku). Haku rajataan bboxilla (`minLon,minLat,maxLon,maxLat,EPSG:4326`), ja säteen sisällä olo lasketaan haversine-etäisyydellä. Postinumeron keskipiste on asutuksen (väestöpainotettu) keskipiste. Välimuisti 30 vrk. Ajoaika-alueet lisätään, kun reitityspalvelu on valittu.

- Asiakastarkistus yhdistää YTJ:n, kaupparekisterin ilmoitukset, PRH:n digitaaliset tilinpäätökset ja Verohallinnon yhteisöverotiedot. Yrityksen tilanteen koodit (KONK, SELTILA, SANE) suomennetaan YTJ:n description-rajapinnan mukaan. Verovelkarekisteristä ei ole rajapintaa eikä avointa dataa (Verohallinto ei julkaise listaa), joten se ohjataan tarkistamaan YTJ:n verkkopalvelusta.

- Markkinointikalenteri (13.11.2026, `src/kalenteri.js`): ei verkkohakuja. Pyhäpäivät ja liikkuvat juhlat lasketaan säännöistä: kirkkolaki 652/2023 1:6 ja kirkkojärjestys 657/2023 1:4 (pääsiäinen läntisen tavan mukaan, juhannus 20.–26.6. lauantai, pyhäinpäivä 31.10.–6.11. lauantai), laki 388/1937 (itsenäisyyspäivä), asetus liputuksesta 383/1978 2 § (viralliset liputuspäivät), perusopetusasetus 852/1998 7 § (koulutyö päättyy viikon 22 lauantaina) ja direktiivi 2000/84/EY (kesäaika). Vakiintuneet liputuspäivät sisäministeriön sivulta (omat nimet, Lähde-linkki; sivuston teksti ei ole kopioitu, ks. käyttöehdot https://intermin.fi/tietoa-sivustosta). Teemapäivät: 10 käsin valittua YK:n (päätöslauselma, undocs.org) ja WHO:n päivää; YK:n luetteloa ei kopioida, koska YK:n käyttöehdot kieltävät kokoamisen. Suomalaisten järjestöjen päivät järjestöjen omilta sivuilta. Kaupallisten päivien lähteenä Wikidata (CC0). Koululomat Opetushallituksen luettelosta (Kotka ja muut luettelon 20 kaupunkia: Helsinki, Espoo, Vantaa, Hämeenlinna, Joensuu, Jyväskylä, Kajaani, Kokkola, Kouvola, Kuopio, Lahti, Lappeenranta, Mikkeli, Oulu, Pori, Rovaniemi, Seinäjoki, Tampere, Turku, Vaasa; muut kunnat eivät ole mukana). Nimipäiviä ei ole (Yliopiston almanakkatoimiston tekijänoikeus). Tiedot päivitetään käsin kerran vuodessa (PROJECT.md).

## Sotkanet: eräpäivitys D1:een

THL:n ohjeen mukaan Sotkanetin REST-rajapinta on tarkoitettu tietojen noutamiseen erissä, ei suoraan online-käyttöön. Siksi:

- Ajastettu tehtävä (cron 15 min välein) tekee yhden askeleen: päivittää alueluettelon viikoittain, tarkistaa yhden indikaattorin metatiedot tai hakee yhden vuoden dataa. Yksi vuosi kerrallaan pitää ajon Workersin ilmaistason CPU-rajan (10 ms) alla. Data haetaan uudelleen vain, jos THL on päivittänyt sitä (`data-updated`); kesken olevat vuodet ovat jonossa sarakkeessa `pending_years`.
- Tiedot tallennetaan D1-kantaan `aluetieto-sotkanet` (EU-lainkäyttöalue). Työkalut lukevat vain kantaa.
- Ladattavat indikaattorit ovat listassa `src/sotkanet.js` (`INDICATORS`). Lisää tunnus listaan, niin seuraava ajo hakee sen. Mukana vain THL:n ja Tilastokeskuksen tuottamia indikaattoreita (CC BY 4.0); muiden tuottajien (esim. Kela, Valtiokonttori) käyttöehdot pitää tarkistaa erikseen.
- Tallennetaan kuusi viimeisintä vuotta, alueina kunnat, hyvinvointialueet, maakunnat, seutukunnat ja koko maa.

## Rakenteinen tulos

Kaikki työkalut antavat tekstin rinnalla rakenteisen tuloksen (`structuredContent`, kuvattu työkalun `outputSchema`ssa), jotta tuloksia voi käsitellä myös koodina. Teksti on sama kuin ennen.

| Työkalu | Rakenteisen tuloksen kentät |
|---|---|
| `etsi_toimiala` | `hakusana`, `yhteensa`, `osumat` (`koodi`, `nimi`, `taso`; enintään 40) |
| `hae_yrityksia` | `toimiala`, `sivu`, `sivuja`, `yhteensa`, `seuraava`, `vain_toimivat`, `yritykset`, `huomio` |
| `tilasto` | `taulukko`, `otsikko`, `paivitetty`, `rajaus`, `oletusvalinnat`, `yksikot`, `muuttujat`, `rivit` (`tekstit`, `arvo`, `tila`), `huomiot` |
| `alueen_vaesto` | `alue`, `vuosi`, `postinumeroalueet` (asukkaat, naiset, miehet, ikäryhmät, keski-ikä, mediaanitulo; salattu = `null`), `yhteensa` (useammalla alueella), `tuntemattomat` |
| `aluetarkistus` | `toimiala`, `alue`, `kohderyhma`, `vuosi`, `postinumeroalueet` (`yrityksia`, `vaesto`, `asukasta_per_yritys`), `yhteensa`, `tuntemattomat`, `osin_laskematta`, `nayta_yritykset`, `sivu`, `sivuja`, `seuraava`, `yritykset_yhteensa`, `yritykset` (enintään 100 sivulla), `huomio`, `lahteet` |
| `hae_tilastoja` | `hakusana`, `yhteensa`, `sivu`, `sivuja`, `seuraava`, `taulukot` (`tunnus`, `otsikko`, `paivitetty`, `linkki`) |
| `yrityksen_tiedot` | `y_tunnus`, `loytyi`, `nimi`, `tila`, `toimiva`, `tilanteet`, `yritysmuoto`, `toimiala`, `osoite`, `rekisteroity`, `muut_nimet`, `rekisterit` (`rekisteri`, `alkaen`, `paattyy`), `paivitetty`, `huomio` |
| `hintaindeksi` | `indeksi`, `alkaen`, `paattyen`, `viimeisin`, `vuosimuutos_peruste`, `kuukaudet` (`kuukausi`, `pisteluku`, `vuosimuutos`), `paivitetty` |
| `indeksitarkistus` | `indeksi`, `vuosikeskiarvot`, `lahtokohta` ja `tarkistus` (`ajankohta`, `pisteluku`), `muutos_prosenttia`, `kerroin`, `summa` |
| `korot` | `paiva`, `viitekorko_ennen_2009`, `viitekorko` (kausi, korko, EKP:n korko, viivästyskorot), `ohjauskorot`, `historia` |
| `hae_julkisia_palveluja` | `alue`, `hakusana`, `koko_maa`, `yhteensa`, `palvelut` (`tunniste`, `nimi`; enintään 200) |
| `tulevat_paivat` | `alkaen`, `loppuu`, `luokat`, `ala`, `kunta`, `ennakko_paivia`, `huomautukset`, `paivat` (`pvm`, `nimi`, `luokat`, `saanto`, `asema`, `tarjouksiin`, `kampanja_alkaa`, `huom`, `lahde`), `tarkistettu` |
| `koululomat` | `kunta`, `tila`, `lukuvuosi`, `koulu_paattyy_saannon_mukaan`, `saannot`, `loma_ajat`, `tarkistettu` |

- Jokaisessa tuloksessa on `lahde` (`nimi`; `linkki` on valinnainen, esimerkiksi `tulevat_paivat` ja `etsi_toimiala` antavat vain nimen). `tulevat_paivat`: päiväkohtaiset lähteet ovat `paivat[].lahde`.
- Luvut ovat pyöristämättömiä; teksti pyöristää ne kuten ennen. Kuukaudet ja ajankohdat muodossa `vvvv-kk` (vuosikeskiarvo `vvvv`), päivät `vvvv-kk-pp`.
- Rakenteinen tulos rajataan samaan 50 000 merkin rajaan kuin teksti: mukana ovat vain tekstissä kokonaan näkyvät rivit, ja `katkaistu`, `naytetty` ja `rivit_yhteensa` kertovat rajauksen (`hae_yrityksia`, `tilasto`, `aluetarkistus`, `tulevat_paivat`; `hae_julkisia_palveluja` 200 palvelun rajaan).
- `aluetarkistus` sivuttaa yrityslistan: enintään 100 yritystä sivulla ja valinnainen `sivu` (oletus 1). `sivu`, `sivuja`, `seuraava` ja `yritykset_yhteensa` kertovat sivutuksen; `naytetty`, `katkaistu` ja `rivit_yhteensa` koskevat haettua sivua. Postinumeroalueiden taulukko ja `yhteensa`-summat ovat aina kaikista yrityksistä.
- Syöte tarkistetaan näissä työkaluissa skeemaa vasten: väärän tyyppinen arvo on syötevirhe. Poikkeukset ovat `tulevat_paivat`, joka hyväksyy luokat myös pilkuilla eroteltuna merkkijonona, ja `avoimet_tyopaikat`, jonka `kuukausia`-rajan virheteksti pysyy ennallaan; ne tarkistavat syötteen itse.
- Työnvälitystilaston (`avoimet_tyopaikat`) ja Kelan luvut ovat soluina tai pyöristämättöminä lukuina; `avoimet_tyopaikat` antaa solun muodossa `arvo` ja `tila` (`luku`, `salassa`, `ei_tietoa`), jotta salassa pidetty pieni luku ei sekoitu nollaan.

## Käyttörajoitus ja merkinnät

- 30 työkalukutsua minuutissa per MCP-istunto ja 300 per IP-osoite (Cloudflare Rate Limiting).
- Yksi kutsu tekee enintään 45 ulkoista hakua; aluetarkistus enintään 30 postinumerolle kerrallaan.
- Kaikilla työkaluilla `readOnlyHint: true`. Vastauksen enimmäispituus 50 000 merkkiä.

## Kehitys

```
npm install
npm test          # pakollinen testi nauhoitetuilla lähdevastauksilla, ei verkkoa (Node 20+)
npm run test:live # savutesti oikeita lähteitä vasten (noin 5 min)
node test/smoke.mjs --nauhoita   # lisää nauhaan uudet tai muuttuneet haut (--uusi nauhoittaa kaiken alusta)
npm run dev       # paikallinen Worker osoitteessa http://localhost:8787/mcp
```

## Lisenssi

Koodi: MIT, ks. [LICENSE](LICENSE). Data: PRH (YTJ avoin data; kaupparekisterin ilmoitukset CC BY 4.0), Tilastokeskus (CC BY 4.0), THL Sotkanet.fi (THL:n ja Tilastokeskuksen indikaattorit, CC BY 4.0) ja EKP:n tilastot. Tämä ei ole PRH:n, Tilastokeskuksen, THL:n eikä EKP:n palvelu.

## Testit ja lähteiden häiriöt

- `testit.yml` (PR ja main) toistaa lähteiden vastaukset tiedostosta `test/nauha.json.gz`. Punainen tarkoittaa koodivikaa tai sitä, että haku muuttui eikä nauhaa päivitetty (tulosteessa "puuttuu nauhasta").
- `savutesti.yml` ajaa saman testin joka päivä oikeita lähteitä vasten. Jos se kaatuu, repoon avataan issue "Aluetiedon savutesti kaatui" (tai siihen lisätään kommentti). Tulosteen lopussa näkyvät lähteiden häiriöt (403, 429, 5xx, verkkovirheet). Häiriö, josta liitin selviää varalla, ei yksin kaada ajoa.
- Tunnettu vika: avoindata.suomi.fi (Kelan aineiston ainoa jakelupaikka) vastaa liittimen hauille 403, joten `kela_etuudet` ja `kela_vammaistuet` vastaavat, ettei tietoa saada. Estoa ei kierretä. Työkalut toimivat taas, kun esto poistuu. Live-kohdat näkyvät rivillä TUNNETTU.
