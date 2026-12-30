---
title: "Reititys ja reittigeneraattori maalle ja vesille | Polku"
description: "Suunnittele pyörä-, kävely- tai melontareitti, vertaa vaihtoehtoja ja löydä uusia polkuja Stravan tai Garminin avulla. Kokeile reititystä myös ilman nettiä."
translationKey: "routing"
layout: "routing"
kind: "Reititys"
h1: "Reittisuunnittelu maalla ja vesillä"
lede: "Valitse laji ja merkitse kartalle, mistä lähdet ja minne olet menossa. Maastopyörällä voit suosia teknisiä polkuja, maantiepyörällä asfalttia ja meloessa tuulelta suojaisia rantoja. Jos tiedät vasta lähtöpaikan, Polku voi ehdottaa sinulle lenkkejä ajan tai matkan perusteella."
contents: "Tällä sivulla"
links:
  - {id: "loops-h", name: "Reittigeneraattori"}
  - {id: "alternatives-h", name: "Vaihtoehtoiset reitit"}
  - {id: "been-h", name: "Uudet polut ja oma liikuntahistoria"}
  - {id: "reach-h", name: "Saavutettavuuskartta"}
  - {id: "water-h", name: "Vesireititys"}
  - {id: "speed-h", name: "Nopeusvertailu"}
  - {id: "where-h", name: "Reititys ilman nettiä"}
open: "/?v=1&r=wzrnJof%60wCod%40fEw%7CAoK&m=aa&a=mtb"
bench:
  heading: "Reitityksen nopeus reittiviivaa vedettäessä"
  where: "Valitse testialue"
  hint: "Käynnistä vertailu tai käy se läpi siirto kerrallaan liukusäätimellä."
  done: "Näin monta reittiä ehti testin aikana kartalle: Polku {new}, BRouter laitteella {old}, brouter.de {web}."
  play: "Toista"
  pause: "Keskeytä"
  again: "Toista uudelleen"
  time: "Aikaa kulunut"
  timeH: "Päivitysaika (mediaani)"
  countH: "Reittejä kartalla"
  try: "Kokeile tätä reittiä Polussa"
  about:
    new: "Polku: reitti lasketaan omalla laitteella etukäteen valmistellulla kartalla"
    old: "BRouter omalla laitteella ilman valmisteluja"
    web: "BRouterin julkinen palvelin: jokainen reitti haetaan verkosta"
  names:
    new: "Polku"
    old: "BRouter laitteella"
    web: "brouter.de"
  note: "Vertailu on tallennettu 2026-12-10. Reittipistettä siirrettiin {drag_per_second} kertaa sekunnissa, ja jokainen reitti ilmestyy kartalle samalla hetkellä kuin mittauksessa. Palvelimelta brouter.de reittejä kysyttiin yksi kerrallaan {drag_web_pause} sekunnin välein, ja toistossa ne tulevat peräkkäin."
  credit: "on BRouterin julkinen reitityspalvelu."
  places:
    - id: "hki"
      name: "Helsinki"
      alt: "Maastopyöräilyreitti Helsingin Keskuspuistossa Pirkkolan ja Paloheinän välillä"
      open: "/?v=1&r=wzrnJof%60wCod%40fEw%7CAoK&m=aa&a=mtb"
      new: "{drag_hki_new_lo}–{drag_hki_new_hi} ms"
      old: "{drag_hki_old_lo}–{drag_hki_old_hi} ms"
      web: "{drag_hki_web_med} ms"
      linesNew: "{drag_hki_lines_new} / {drag_spots}"
      linesOld: "{drag_hki_lines_old} / {drag_spots}"
      linesWeb: "{drag_hki_lines_web} / {drag_spots}"
    - id: "jkl"
      name: "Jyväskylä"
      alt: "Maastopyöräilyreitti Jyväskylän Laajavuoren ulkoilualueella"
      open: "/?v=1&r=_r%7DzJ_ht%7BCg%5E_q%40g%5EgbC&m=aa&a=mtb"
      new: "{drag_jkl_new_lo}–{drag_jkl_new_hi} ms"
      old: "{drag_jkl_old_lo}–{drag_jkl_old_hi} ms"
      web: "{drag_jkl_web_med} ms"
      linesNew: "{drag_jkl_lines_new} / {drag_spots}"
      linesOld: "{drag_jkl_lines_old} / {drag_spots}"
      linesWeb: "{drag_jkl_lines_web} / {drag_spots}"
examples:
  - id: "loops"
    heading: "Reittigeneraattori ajan tai matkan mukaan"
    text:
      - "Valitse **Ehdota reittejä**, merkitse lähtöpaikka ja anna lenkille tavoiteaika tai pituus. Voit pyytää esimerkiksi kahden tunnin maastopyörälenkkiä, jolla pääsisit ajamaan mahdollisimman paljon polkuja. Voit valita matkan varrelta paikan, jossa haluat käydä, tai pyytää Polkua suunnittelemaan menomatkan vastatuuleen."
      - "Polku voi laskea omalla laitteellasi satoja, joskus tuhansiakin lenkkejä. Se vertaa arvioitua ajoaikaa toiveeseesi, laskee polkujen osuuden ja selvittää, kuinka paljon joutuisit ajamaan samaa reittiä kahteen kertaan. Kartalle Polku valitsee kolme toiveisiisi parhaiten sopivaa, keskenään erilaista lenkkiä. Jos laskenta ei onnistu laitteellasi, reitityspalvelin etsii lenkkejä eri suunnista."
    label: "Maastopyörälenkin pituus"
    note: "Finale Ligure, Italia. Värit erottavat kolme reittiehdotusta. Muuta matkaa nähdäksesi, miten reitit vaihtuvat."
    guide: {page: "/oppaat/reittigeneraattori", label: "Näin teet oman lenkin"}
  - id: "been"
    heading: "Uusia reittejä Stravan ja Garminin liikuntahistorian avulla"
    text:
      - "Kun tuot Stravasta tai Garminista liikuntahistoriasi zip-tiedostona, näet samalla kartalla kaikki tiet ja polut, joita pitkin olet liikkunut. Voit käyttää näitä tietoja myös reittisuunnittelussa. Valitse reittigeneraattorissa **Minulle uutta**, niin Polku etsii lenkkejä, joilla pääset kulkemaan mahdollisimman paljon sinulle uusia teitä ja polkuja."
      - "Jokaisesta ehdotuksesta näet, kuinka suuri osa reitistä on sinulle uutta. Liikuntahistoriasi pysyy omalla laitteellasi."
    guide: {page: "/oppaat/uusia-polkuja", label: "Tuo omat lenkkisi Polkuun"}
  - id: "reach"
    heading: "Juoksu- ja pyöräilyreitit ajan mukaan"
    text:
      - "Polun saavutettavuuskartta näyttää, mille teille ja poluille ehdit omalla vauhdillasi. Valitse **Kuinka pitkälle pääsen?** ja aseta pyörälenkin kestoksi esimerkiksi tunti. Voit laskea ajan pelkälle menomatkalle tai meno- ja paluumatkalle yhteensä. Voit myös kertoa, mihin kellonaikaan sinun pitää olla takaisin."
      - "Polku laskee omalla laitteellasi, kuinka kauan matka kestäisi alueen teitä ja polkuja pitkin. Laji, reittityyli, korkeuserot ja alusta vaikuttavat siihen, mitkä reitit kartalla korostuvat. Napauta kiinnostavaa polkua, niin saat reitin sinne."
      - "Jos haluat lyhentää jo suunnittelemaasi lenkkiä, paina saapumisaikaa ja valitse uusi paluuaika. **Sovita aikaan** näyttää, mistä voit oikaista ja kuinka paljon matka lyhenee."
    label: "Polkujuoksu, meno ja paluu yhteensä"
    note: "Vihreä merkki on lähtöpaikka Laajavuoressa Jyväskylässä. Keltaisella näkyvät tiet ja polut, joille ehdit juosta ja joilta ehdit takaisin valitussa ajassa. Arvio ei huomioi taukoja eikä tuulta. Lauttayhteydet jäävät pois reiteiltä."
  - id: "water"
    heading: "Vesireititys kajakille, kanootille ja SUP-laudalle"
    text:
      - "Polulla on oma reititysmoottori melontaan ja uintiin. Kun merkitset lähtöpaikan ja määränpään kartalle, Polku etsii reitin vesitse saarten ja niemien ohi. Valitsemalla reittityyliksi **Pysy suojassa** voit suosia tuulelta suojaisia osuuksia, vaikka melontamatka hieman pitenisi."
      - "Järvillä ja saaristossa Polku arvioi aallokkoa sen perusteella, mistä suunnasta ja kuinka kovaa tuulee ylityksen aikaan ja kuinka pitkän matkan tuuli pääsee puhaltamaan avovettä pitkin. Jos siirrät lähtöä tai lisäät reitille tauon, näet ennusteen uuden aikataulusi mukaan."
    guide: {page: "/oppaat/melontareitti", label: "Suunnittele melontareitti"}
compare:
  heading: "Vaihtoehtoiset reitit koko lenkille tai yhdelle osuudelle"
  lede: "Kun lisäät tai siirrät reittipistettä ja pysähdyt hetkeksi, Polku voi näyttää kartalla myös muita tapoja päästä samaan paikkaan. Pyöräillessä vaihtoehtona voi olla esimerkiksi maantien vieressä kulkeva pyörätie tai reitti, jolla on vähemmän nousua."
  steps:
    - name: "Vertaa kolmea lenkkiä"
      shot: "loops-compare.webp"
      alt: "Kolmen Tampereen seudun maastopyörälenkin korkeusprofiilit samassa mittakaavassa."
      text: "Napauta **Vertaa**, niin näet lenkkien korkeusprofiilit rinnakkain. Voit vertailla polkujen vaativuutta, katsoa, kuinka suuri osa lenkistä kulkee rantaa pitkin ja tarkistaa kartalta, mitkä osuudet on valaistu. Uusia ehdotuksia saat valitsemalla **Lisää reittejä**."
      page: "/oppaat/reittigeneraattori"
      label: "Katso esimerkki Tampereelta"
    - name: "Vaihda vain hankala pätkä"
      shot: "plan-ways.webp"
      alt: "Polku näyttää kartalla vaihtoehdot A ja B samojen reittipisteiden välillä."
      text: "Napauta reittiviivaa ja valitse **Vaihtoehdot**. Saat samojen pisteiden välille enintään kaksi muuta reittiä. Näet, paljonko matka, aika, nousu ja polkujen osuus muuttuisivat. Voit palata alkuperäiseen reittiin, vetää viivan itse toiselle polulle tai rajata kartalta alueen, jonka haluat kiertää."
      page: "/oppaat/reitin-suunnittelu"
      label: "Näin muokkaat reittiä"
what:
  heading: "Syvyydet, väylät ja kantotaipaleet"
  text:
    - "Kun pyydät Polkua ehdottamaan melontalenkkiä, voit valita lähtöpaikan, matkan ja suunnan. Suunnilleen toivomasi pituisista lenkeistä Polku näyttää ensimmäisenä sen, jolla ylittäisit vähiten laivaväyliä."
    - "Voit suosia rannan lähellä kulkevaa reittiä ja säätää erikseen, miten haluat huomioida esimerkiksi kivet, kosket ja kantomatkat. Siellä, missä Polulla on reititykseen sopivia syvyystietoja, se voi ohjata melontareitin matalikon ohi. Padon kohdalla Polku voi etsiä kantotaipaleen lähiseudun polkuja ja rauhallisia teitä pitkin."
    - "Tarkista olosuhteet ja väylien ylitykset paikan päällä, sillä Polku ei korvaa virallista merikarttaa."
speed:
  heading: "Reitityksen nopeus käytännössä"
  lede: "Kun vedät reittiviivaa kartalla, Polku laskee reitin uudelleen jo vedon aikana. Vertailussa näkyy, kuinka monta kertaa reitti ehti päivittyä saman vedon aikana Polussa ja BRouterissa samalla Macilla ja samalla aineistolla. Mukana on myös BRouterin julkinen palvelin brouter.de."
  strips: "Jokaisessa testissä reittipistettä siirrettiin {drag_spots} kertaa, {drag_per_second} kertaa sekunnissa. Yksi ruutu on yksi siirto, ja täytetty ruutu tarkoittaa, että uusi reitti ehti kartalle."
  note: "Sivun alussa voit toistaa saman mittauksen kartalla. Lopullinen reitti lasketaan, kun päästät irti, ja se voi poiketa hieman vedon aikana näkyneestä reitistä."
  stats:
    - label: "läpi käytyjä lenkkejä yhtä pyyntöä kohti"
      figure: "{loops_tried_lo}–{loops_tried_hi}"
      sub: "Kolme reittiehdotusta valmistui Jyväskylässä {loops_on_lo}–{loops_on_hi} sekunnissa, ilman valmisteluja {loops_off_lo}–{loops_off_hi} sekunnissa"
    - label: "reittiosuutta, joilla tulos vastasi BRouteria"
      figure: "{compare_legs}<small> / {compare_legs}</small>"
      sub: "{compare_same_line} niistä oli täsmälleen samoja, ja loputkin olivat BRouterin omalla mittarilla yhtä hyviä"
    - label: "reititysverkon valmisteluun Helsingissä"
      figure: "{prepare_hki_lo}–{prepare_hki_hi}<small> s</small>"
      sub: "Se tapahtuu taustalla. Jyväskylässä siihen meni {prepare_jkl_lo}–{prepare_jkl_hi} sekuntia"
  foot: "Mittaukset tehtiin 2026-12-10 Polun silloisella versiolla Macin Chrome-selaimessa, jota ajettiin ilman ikkunaa. Lajina oli maastopyöräily ja aineistona Suomen reititysaineisto. Reittejä verrattiin BRouterin reitteihin Tampereen seudulla."
how:
  heading: "Sama retki voi jatkua jalan, pyörällä tai meloen"
  cards:
    - name: "Valitse reittityyli"
      items: ["Voit suosia maastopyörällä sujuvia tai teknisesti vaativia polkuja ja gravelpyörällä sorateitä.", "Voit muuttaa tyyliä yhdellä osuudella tai vaihtaa lajia kesken retken. Myös tauot, vaihdot ja yöpymiset vaikuttavat aikatauluun."]
      page: "/oppaat/reitin-suunnittelu"
      label: "Suunnittele reitti"
    - name: "Kokeile toista lähtöaikaa"
      items: ["Polku hakee ennusteen reitin varrelta niille ajoille, jolloin olisit kussakin paikassa.", "Jos vastatuuli hidastaa menoa, Polku laskee saapumisajat uudelleen ja tarkistaa ennusteet myöhemmälle ajalle."]
      page: "/oppaat/reitin-saa"
      label: "Vertaa lähtöaikoja"
    - name: "Ota kartta mukaan"
      items: ["Kun lataat kartan ja reititysaineiston etukäteen, voit suunnitella kiertotien myös ilman nettiä.", "Voit seurata reittiä puhelimella tai viedä sen kelloon tai pyörätietokoneeseen."]
      page: "/oppaat/offline-kartta"
      label: "Lataa offline-kartta"
where:
  heading: "Reititys omalla laitteella ja ilman nettiä"
  lede: "Maalla Polku käyttää avointa BRouter-reititysmoottoria. WebAssemblyn ansiosta se toimii suoraan puhelimen selaimessa. Polku valmistelee lähialueen tiet ja polut taustalla, jotta se ehtii etsiä uuden reitin jo sillä aikaa, kun vedät reittiviivaa kartalla."
  items:
    - "Valitse **Asetukset → Tietolähteet → Missä reitit lasketaan**. Valinta koskee maalla kulkevia reittejä."
    - "**Automaattinen** on oletus. Jos laite ei saa reittiä heti valmiiksi, Polku lähettää reittipisteet omalle reitityspalvelimelleen. Jos palvelin on hidas, myös laite aloittaa laskennan, kunhan aineisto on ladattu. Kun aineisto on ladattu, laite laskee myös reittiehdotukset, vaihtoehdot ja vedon aikana näkyvän reitin."
    - "**Tällä laitteella** pitää reittipisteet omalla laitteellasi. Lataa uuden alueen aineisto ennen kuin jäät ilman yhteyttä ja kytke selaimen tiedonsäästö pois päältä. Jos pitkän reitin aineisto ei mahdu laitteelle, lisää reittipisteitä tai valitse Automaattinen."
    - "**Palvelimella** ohjaa laskennan Polun palvelimelle. Laite laskee reitin vain, jos yksikään palvelin ei vastaa ajoissa ja aineisto on jo laitteella."
    - "Kun palvelimen käyttö on sallittu, Polku voi kysyä reittiä BRouterin julkiselta palvelimelta, jos oma palvelin ei vastaa eikä aineistoa ole laitteella. Jos BRouter ei vastaa tai löydä reittiä, Polku kokeilee vielä Valhallaa. Huomioista näet, jos se laski osan reitistä."
end: "Kokeile reittisuunnittelua Polussa"
endLede: "Polku on maksuton ja toimii suoraan selaimessasi. Asennusta tai käyttäjätiliä ei tarvita."
---
