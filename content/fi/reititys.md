---
title: "Reititys, joka pysyy sormen mukana | Polku"
description: "Vedä reittipistettä Polun kartalla, niin reitti seuraa millisekunneissa: Polku valmistelee alueen kartan laitteellesi. Kokeile tallennetuilla vedoilla BRouteria vastaan."
translationKey: "routing"
layout: "routing"
kind: "Reititys"
h1: "Reitti on valmis ennen kuin nostat sormen"
lede: "Polku laskee reitit laitteellasi. Se valmistelee alueen kartan kerran taustalla, ja sen jälkeen vedetyn reittipisteen reitti seuraa millisekunneissa."
open: "/?v=1&r=otrnJ%7B%7D%7EvC_jA_Xc%5B%7B_B&m=aa&a=mtb"
bench:
  where: "Missä vedot tallennettiin"
  pad: "Vedä pistettä, napauta kohtaa, johon sen pitäisi mennä, tai siirrä sitä nuolinäppäimillä. Kaksi viivaa seuraa sitä, ja kumpikin piirtyy silloin, kun sen reititin piirsi viivansa tallennetussa vedossa."
  hint: "Vedä pistettä. Kumpi viiva pysyy mukana?"
  done: "Piirretyt viivat: Polku {new}, BRouter {old}."
  places:
    - id: "hki"
      name: "Helsinki"
      old: "{drag_hki_old_lo}–{drag_hki_old_hi} ms"
      new: "{drag_hki_new_lo}–{drag_hki_new_hi} ms"
      times: "{drag_hki_times_lo}–{drag_hki_times_hi} kertaa nopeampi"
      linesNew: "{drag_hki_lines_new} / {drag_spots}"
      linesOld: "{drag_hki_lines_old} / {drag_spots}"
    - id: "jkl"
      name: "Jyväskylä"
      old: "{drag_jkl_old_lo}–{drag_jkl_old_hi} ms"
      new: "{drag_jkl_new_lo}–{drag_jkl_new_hi} ms"
      times: "{drag_jkl_times_lo}–{drag_jkl_times_hi} kertaa nopeampi"
      linesNew: "{drag_jkl_lines_new} / {drag_spots}"
      linesOld: "{drag_jkl_lines_old} / {drag_spots}"
speed:
  heading: "Reitti pysyy sormen alla"
  lede: "Vertailukohta on BRouter, joka laskee Polun reitit siellä, missä karttaa ei ole vielä valmisteltu: sama kone, sama data, sama veto."
  strips: "Tallennetut vedot, yksi kummallekin reitittimelle kummassakin kaupungissa: reittipiste siirtyi {drag_spots} kertaa, {drag_per_second} kertaa sekunnissa. Jokainen ruutu on yksi siirto, ja täytetyn ruudun viiva ehti kartalle."
  note: "Yllä oleva kokeilu toistaa nämä vedot: kukin viiva piirtyy silloin, kun sen reititin piirsi viivansa tallenteessa, ja kulkee sinne, missä pisteesi oli sillä hetkellä. Selaimessasi ei lasketa reittiä."
  stats:
    - label: "lenkkiä kokeillaan kierrokseen"
      figure: "{loops_tried_lo}–{loops_tried_hi}"
      sub: "kolme parasta esiin {loops_on_lo}–{loops_on_hi} sekunnissa Jyväskylässä · ilman valmisteltua karttaa {loops_off_lo}–{loops_off_hi} s"
    - label: "reittiä täsmälleen yhtä hyviä kuin BRouterin"
      figure: "{compare_legs}<small> / {compare_legs}</small>"
      sub: "{compare_same_line} kulkee juuri BRouterin viivaa, loput toista yhtä edullista viivaa"
    - label: "Helsingin kartta valmisteltu"
      figure: "{prepare_hki_lo}–{prepare_hki_hi}<small> s</small>"
      sub: "kerran, taustalla · Jyväskylän kartta {prepare_jkl_lo}–{prepare_jkl_hi} sekunnissa"
  foot: "Mitattu 2026-12-10 Polun omilla mittaustyökaluilla: Polun sen päivän koodi headless-Chromessa kehitys-Macilla, maastopyöräily ja Suomen reititysdata. Reittien kustannuksia verrattiin Tampereen ympäristössä."
how:
  heading: "Miten se toimii"
  lede: "Kaksi ensimmäistä vaihetta tehdään alueelle kerran, kolmas aina, kun liikutat reittipistettä."
  cards:
    - name: "Reititysdata laitteelle"
      items: ["Ladataan sieltä, missä suunnittelet, 1° × 1° paloina", "Polun omasta, viikoittain päivitetystä kopiosta", "Reitit lasketaan laitteellasi, myös ilman verkkoa"]
    - name: "Kartta valmistellaan"
      items: ["Taustalla, kun reitti tulee alueelle ensimmäistä kertaa", "Jää laitteelle, joten seuraavalla kerralla se on valmiina", "BRouter laskee reitit sillä välin"]
    - name: "Reitti millisekunneissa"
      items: ["Vedetyn reittipisteen viiva tulee valmistellusta kartasta", "Kierrokseen kokeillaan satoja lenkkejä, ja kolme parasta tulee esiin", "BRouter tarkistaa jokaisen reitin, jonka pidät, ja vaihtaa tilalle omansa, jos se on edullisempi"]
where:
  heading: "Missä reitit lasketaan"
  lede: "Polku kokeilee näitä tässä järjestyksessä. Jos reitti tulee varapalvelusta, Tarkista kertoo sen."
  items:
    - "Laitteellasi, kun alueen reititysdata on siellä: valmistellusta kartasta tai BRouterilla"
    - "Polun omalla BRouter-palvelimella missä päin maailmaa tahansa, kun reitti on alueen ensimmäinen tai data ei ole laitteellasi"
    - "Julkisella BRouterilla, jos Polun palvelin ei vastaa"
    - "Valhallalla varalla, jos BRouter pysähtyy, lakkaa vastaamasta tai ei löydä reittiä"
end: "Vedä reittiä oikealla kartalla"
---
