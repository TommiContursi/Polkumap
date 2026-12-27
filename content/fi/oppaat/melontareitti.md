---
title: "Melontareitin suunnittelu Pojun kanssa | Polku"
description: "Näin suunnittelet melontaretken Polulla vaihe vaiheelta: reitti vesitse, laivaväylien ylitykset, paras lähtöaika ja paluumatkan tuuli. Maksutta, ilman tiliä."
translationKey: "guide-paddle"
layout: "guide"
open: "/?sport=paddle#13/60.155/24.97"
kind: "Melonta"
h1: "Suunnittele melontareitti"
lede: "Suunnittele kajakki-, kanootti- tai SUP-retki kartalla. Tutki väylien ylityksiä, tuulta, aallokkoa ja sitä, miten lähtöajan muuttaminen vaikuttaa koko retken olosuhteisiin."
hero:
  shot: "water.webp"
  alt: "Melontareitti Polun kartalla Kaivopuistosta Suomenlinnaan, suoraan saarten välisen väylän yli."
steps:
  heading: "Neljä vaihetta"
  lede: "Avaa kartta tämän sivun viereen ja tee samalla kun luet. Aikaa menee pari minuuttia."
  items:
    - shot: "vesi-kartta.webp"
      name: "Piirrä reitti rannasta alkaen"
      line: "Valitse lajin valikosta aluksesi, **Merikajakki**, **Kanootti** tai **SUP**, ja paina **Piirrä reitti**. Napauta vettä lähtörannan edustalla ja sitten paikkaa, johon olet menossa. Reitti kulkee vesitse ja etsii kantotaipaleet patojen ja koskien ohi. Polku huomioi kartoitettuja kiviä ja matalikoita alueilla, joilla aineistoa on saatavilla."
      items:
        - "Jos osut paikan kuvakkeeseen, sen kortti aukeaa: paina siitä **Aloita reitti tästä** tai **Lisää reittiin**"
        - "Vedä viivaa mistä tahansa, niin reitti etsii uuden tien"
        - "Kun reitti on mieleisesi, paina keltaista **Valmis**-painiketta"
      pins:
        - [6.9, 16.7, "Reitti alkaa tästä. Varmista ennen lähtöä, että rannasta pääsee vesille."]
        - [66.7, 37.8, "Merimerkit ovat Väylävirastolta. Napauta merkkiä kartalla, niin näet, mikä se on."]
    - shot: "vesi-heads-up.webp"
      card: true
      name: "Katso, mitä reitti ylittää"
      line: "Avaa reitin kortista **huomiot**. Kun laivaväylä on pakko ylittää, Polku vie reitin suoraan yli ja kertoo, missä kohdassa. Milloin ylität, sen päätät itse: seuraa liikennettä ja väistä."
      items:
        - "Jokainen huomio on merkitty myös reitille"
        - "Napauta huomiota, niin näet paikan ja ohjeen"
        - "**Mitä Polku tarkisti** luettelee kaiken, mitä on katsottu"
      pins:
        - [79.5, 90, "Reitti ylittää Särkän väylän {paddle_fairway_km} km:n kohdalla. Ylitä nopeasti ja suoraan."]
    - shot: "vesi-saa.webp"
      card: true
      name: "Valitse lähtöaika"
      line: "Paina reitin kortista **Lähtö nyt**, niin päivä aukeaa reittisi alle. Kun vedät sitä sivusuunnassa, sade ja tuuli siirtyvät matkan varrella. Alla jokainen palkki on yksi tunti, ja mitä korkeampi palkki, sitä parempi hetki lähteä."
      items:
        - "Paina päivää, niin pääset sen parhaaseen lähtöaikaan"
        - "Voit asettaa myös ajan, jolloin haluat olla perillä, ja Polku laskee siitä lähtöajan"
        - "Punainen palkki on tunti, jota Polku ei suosittele, esimerkiksi ukkosen tai liian kovan aallokon takia"
      pins:
        - [84, 80, "Kello 20 tuuli on tyyntynyt ja aallokko pientä, joten palkki on korkeimmillaan."]
    - shot: "saa-kartta.webp"
      name: "Katso, miten tuuli ja sade liikkuvat"
      line: "Paina **Sää** ja vedä aikajanaa jopa {timeline_h} tuntia eteenpäin. **Retkesi** näyttää, missä olet minäkin tuntina."
      items:
        - "Sadetutka on Ilmatieteen laitokselta"
        - "Aallot ja virtaukset liikkuvat vedessä ennusteen mukaan"
        - "Loitonna karttaa, laita **Paikat** päälle ja napauta paikkakuntaa, niin näet sen oman ennusteen"
      pins:
before:
  heading: "Entä paluumatka?"
  lede: "Menomatkan myötätuuli on usein paluulla vastassa. Paina reitin kortista **Palaa lähtöön**, niin näet koko retken tuulen. Puhelimessa se on kohdassa **Lisää**. Katso ennen lähtöä vielä **Huomiot**, joissa näkyvät myös Ilmatieteen laitoksen tuulivaroitukset, ja kerro jollekulle reittisi ja paluuaikasi."
device:
  label: "Poju, oppaasi"
  name: "POJU · KENTTÄOPAS"
  hide: "Piilota"
  show: "Näytä Poju"
  steps:
    - step: "alku"
      state: "waving"
      say: "Moi, olen Poju! Suunnitellaan yhdessä melontaretki, rannasta kotimatkan tuuleen asti."
      read:
        - ["Laji", "Melonta"]
        - ["Paikka", "Helsinki"]
        - ["Reitti", "{paddle_km} km"]
    - step: "askel-1"
      state: "review"
      say: "Aloitetaan rannasta. Reitti kiertää kaislikot, kivet ja matalikot, jotka Polku tuntee."
      read:
        - ["Osuus", "Vesitse"]
        - ["Matka", "{paddle_km} km"]
        - ["Kantoa", "{paddle_carry_m} m"]
    - step: "askel-2"
      state: "waiting"
      say: "Laivaväylä edessä. Katso molempiin suuntiin ennen kuin ylität."
      read:
        - ["Huomiot", "{paddle_checks}"]
        - ["Väylä", "km {paddle_fairway_km}"]
        - ["Aika", "{paddle_min} min"]
    - step: "askel-3"
      state: "failed"
      say: "Huh, tuulta {paddle_wind_ms} m/s ja puuskissa {paddle_gusts_ms}, ja {paddle_headwind_pct} % matkasta vastatuuleen. Etsitään parempi tunti."
      read:
        - ["Tuuli", "{paddle_wind_ms} m/s S"]
        - ["Puuskat", "{paddle_gusts_ms} m/s"]
        - ["Vastatuuli", "{paddle_headwind_pct} %"]
    - step: "askel-4"
      state: "review"
      say: "Sade ja tuuli liikkuvat kartalla, kun vedät aikajanaa. Lähde, kun ne ovat puolellasi."
      read:
        - ["Aikajana", "{timeline_h} h"]
        - ["Tutka", "Ilmatieteen laitos"]
        - ["Askel", "{timeline_step_h} h"]
    - step: "lahto"
      state: "jumping"
      say: "Kerro jollekulle reittisi ja paluuaikasi. Sitten vesille. Hyvää retkeä!"
      read:
        - ["Reitti", "kerro jollekulle"]
        - ["Paluuaika", "sovi"]
        - ["Varoitukset", "tarkista"]
---
