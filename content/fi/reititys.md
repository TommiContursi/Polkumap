---
title: "Reititys ja reittigeneraattori maalle ja vesille | Polku"
description: "Suunnittele pyörä-, kävely- tai melontareitti, vertaa vaihtoehtoja ja löydä uusia polkuja Stravan tai Garminin avulla. Kokeile reititystä myös ilman nettiä."
translationKey: "routing"
layout: "routing"
kind: "Reititys"
h1: "Näin Polku valitsee reitin"
lede: "Välillä tiedän polun tarkkuudella, mistä haluan ajaa. Useimmiten tiedän lähinnä sen, paljonko minulla on aikaa ja millaisessa maastossa tekisi mieli ajaa. Silloin annan Polun ehdottaa muutamaa lenkkiä ja vedän reittiviivaa sormella, jos haluan käydä vielä jossain matkan varrella."
contents: "Tällä sivulla"
links:
  - {id: "loops-h", name: "Reittigeneraattori"}
  - {id: "alternatives-h", name: "Vaihtoehtoiset reitit"}
  - {id: "been-h", name: "Uusia polkuja omasta historiasta"}
  - {id: "reach-h", name: "Kuinka pitkälle ehdin?"}
  - {id: "water-h", name: "Vesireititys"}
  - {id: "speed-h", name: "Nopeusvertailu"}
  - {id: "where-h", name: "Reititys ilman nettiä"}
open: "/?v=1&r=wzrnJof%60wCod%40fEw%7CAoK&m=aa&a=mtb"
bench:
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
    heading: "Reittigeneraattori etsii kolme erilaista lenkkiä"
    text:
      - "Jos pyydän tunnin maastopyörälenkkiä, ajaisin mielelläni mahdollisimman suuren osan siitä poluilla. Etenkin vieraalla paikkakunnalla olisi myös kiva nähdä vähän muutakin kuin samat polut paluumatkalla toiseen suuntaan."
      - "Valitse **Ehdota reittejä** ja kerro, kuinka kauan tai kuinka pitkälle haluat ajaa. Voit valita suunnan, suosia tietynlaista alustaa tai pyytää lenkin vaikka näköalapaikan kautta. Polku voi laskea laitteellasi satoja, joskus tuhansiakin lenkkejä. Se vertaa muun muassa ajoaikaa, polkujen osuutta ja sitä, kuinka paljon joutuisit ajamaan samaa reittiä kahteen kertaan. Saat vertailtavaksi kolme keskenään erilaista lenkkiä, jotka vastaavat parhaiten toiveitasi."
      - "Kokeile, miten lenkit muuttuvat, kun annat itsellesi muutaman kilometrin lisää ajettavaa Italian Finale Liguressa."
    guide: {page: "/oppaat/reittigeneraattori", label: "Näin teet oman lenkin"}
  - id: "been"
    heading: "Löydä uusia polkuja Stravan tai Garminin avulla"
    text:
      - "Monellako kotisi lähellä olevalla polulla et ole vielä käynyt? Kun tuot Stravasta tai Garminista liikuntahistoriasi zip-tiedostona, voit katsoa kartalta, missä olet vuosien varrella liikkunut. Historia pysyy omalla laitteellasi."
      - "Minusta tässä on erityisen hauskaa se, että voin valita **Minulle uutta** ja pyytää Polkua suunnittelemaan seuraavan lenkkini mahdollisimman pitkälti niitä polkuja pitkin, jotka ovat tähän asti jääneet ajamatta. Jokaisesta ehdotuksesta näet, kuinka suuri osa lenkistä on sinulle uutta."
    guide: {page: "/oppaat/uusia-polkuja", label: "Tuo omat lenkkisi Polkuun"}
  - id: "reach"
    heading: "Kuinka kaukana ehdit käydä?"
    text:
      - "Vastarannalla näkyvälle laavulle voi olla linnuntietä muutama sata metriä. Polkua pitkin sinne päästäkseen saattaa joutua kiertämään puoli järveä. Ja jos juokset menomatkan alamäkeen, sinulla pitäisi olla aikaa kiivetä sama mäki vielä takaisin."
      - "Kokeile vaihtaa lenkin kestoa. Kartalla näkyvät ne tiet ja polut, joille ehdit Polun arvion mukaan juosta ja joilta ehdit myös ajoissa takaisin. Polku huomioi vauhtisi, mäet ja alustan, mutta ei tuulta, taukoja eikä lauttoja. Kun napautat Polussa korostettua polkua, saat reitin sinne."
  - id: "water"
    heading: "Vesireititys kajakille, kanootille ja SUP-laudalle"
    text:
      - "Melontaan ja uintiin tein oman reititysmoottorin. Meloisin itse mielelläni vähän pidemmän matkan, jos pääsisin samalla saaren suojaan. Valitse reittityyliksi **Pysy suojassa** ja kokeile, mistä Polku veisi sinut merikajakilla ja mistä kanootilla tai SUP-laudalla."
      - "Järvillä ja saaristossa Polku arvioi aallokkoa sen perusteella, kuinka pitkän matkan tuuli pääsee puhaltamaan avovettä pitkin ja miten kovaa tuulee siinä vaiheessa, kun olet ylittämässä selkää. Kokeile siirtää lähtöä tai lisätä saareen lounastauko ja katso, miltä paluumatka näyttää sen jälkeen."
    guide: {page: "/oppaat/melontareitti", label: "Suunnittele melontareitti"}
compare:
  heading: "Vaihtoehtoiset reitit koko lenkille tai yhdelle osuudelle"
  lede: "Muuten hyvästä lenkistä vaihtaisin joskus vain sen vilkasliikenteisen tienpätkän kotimatkalla. Voit vertailla kokonaisia lenkkejä tai pyytää Polulta toista reittiä kahden pisteen välille ja jättää muun lenkin ennalleen."
  steps:
    - name: "Vertaa kolmea lenkkiä"
      shot: "loops-compare.webp"
      alt: "Kolme maastopyörälenkkiä samassa mittakaavassa. Profiilien alta näkee, kuinka pitkä matka kunkin lenkin vaikeinta polkua on."
      text: "Napauta **Vertaa** ja valitse **Vaikein polku**. Kaksi lenkkiä voi näyttää yhtä vaativilta, vaikka toisella joutuisit taluttamaan pyörää vain muutaman metrin ja toisella vähän väliä. Voit kiinnittää suosikkisi nastalla ja pyytää sen rinnalle uusia ehdotuksia valitsemalla **Lisää reittejä**."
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
  lede: "Minua kiinnosti, kuinka moni puhelimen tai tietokoneen laskemista reiteistä ehtii oikeasti näkyä kartalla ennen kuin sormi on jo seuraavassa kohdassa. Vertailin Polkua ja BRouteria samalla Macilla ja samalla aineistolla. Mukana on myös BRouterin julkinen palvelin brouter.de."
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
