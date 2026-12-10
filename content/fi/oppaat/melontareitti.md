---
title: "Melontareitin suunnittelu – Pojun opas | Polku"
description: "Näin suunnittelet melontareitin Polulla: reitti veden yli, laivaväylät, tuuli koko matkalle ja paluu. Maksuton, ilman tiliä."
translationKey: "guide-paddle"
layout: "guide"
kind: "Melonta"
h1: "Suunnittele melontareitti"
lede: "Polku vetää reitin veden yli, ylittää väylät suoraan ja kertoo, millainen tuuli sinua odottaa juuri silloin, kun olet vesillä."
hero:
  shot: "vesi-hero.webp"
  alt: "Melontareitti Kaivopuistosta Suomenlinnaan Polun kartalla."
steps:
  heading: "Neljä vaihetta"
  lede: "Reitti, mitä se ylittää, tuuli ja sää. Paluusuunnitelma lopuksi."
  items:
    - shot: "vesi-kartta.webp"
      name: "Aloita rannasta, ja reitti kulkee veden yli"
      line: "Valitse laji Melonta ja aseta ensimmäinen piste rantaan. Reitti kiertää kaislikot, kivet ja matalikot ja kantaa padot ja kosket ympäri."
      items:
        - "Syvyydet ovat apuna, eivät virallinen merikartta"
        - "Väyläviraston merimerkit, napauttamalla lisätietoa"
        - "Kajakki, kanootti ja SUP, jokaiselle omat valinnat"
      pins:
        - [4.5, 18, "Tässä reitti alkaa. Varmista ennen lähtöä, että rannasta pääsee vesille."]
        - [30, 84, "Syvyysluvut ja -käyrät auttavat, mutta ne eivät ole virallinen merikartta."]
        - [46.4, 23, "Merimerkit ovat Väylävirastolta. Napauta merkkiä kartalla, niin näet mikä se on."]
    - shot: "vesi-heads-up.webp"
      name: "Katso, mitä reitti ylittää"
      line: "Kun reitin on pakko ylittää laivaväylä, Polku vie sen yli suoraan ja kertoo, missä ylitys on. Kartta ei näytä, milloin väylän voi ylittää: tarkista liikenne ja väistämissäännöt."
      items:
        - "Matka, aika ja kantojen pituus"
        - "Osuus polkuja pitkin, suoraan tai veden yli"
        - "Tarkista kertoo väylän ylityksen ja ohjeen siihen"
      pins:
        - [16, 26.5, "1,41 km, 19 min ja 0 m kantoa. Kanto tarkoittaa matkaa, jonka kajakki kulkee maitse."]
        - [71.4, 27.5, "Over water piirtää osuuden veden yli. Follow paths seuraa polkuja, Straight line vetää suoran."]
        - [49, 54, "Reitti ylittää Särkän väylän 0,6 km:n kohdalla. Ylitä nopeasti ja suoraan."]
    - shot: "vesi-saa.webp"
      name: "Katso tuuli koko matkalle, myös paluulle"
      line: "Sää lasketaan sille ajalle, kun olet kussakin reitin kohdassa. Menomatkan myötätuuli tarkoittaa usein paluuta vastatuuleen."
      items:
        - "Lähtöaika tuntinauhalla"
        - "Olot kerrottuna sanoin"
        - "Kuinka suuri osa matkasta on vastatuulta"
        - "Paras lähtöaika etsii tunnit, jolloin ylität selät pienissä aalloissa"
      pins:
        - [36.7, 24.8, "Tuntinauha on lähtöaikasi. Vedä sitä, niin sää lasketaan uudelleen koko reitille."]
        - [43.5, 75.7, "Olot sanoina: tällä tuulella reitti sopii kokeneille melojille."]
        - [47.5, 95, "Vastatuulta 93 % matkasta. Paluu voi olla eri tarina kuin meno."]
    - shot: "saa-kartta.webp"
      name: "Katso sade ja tuuli kartalta"
      line: "Kartan aikajana näyttää {timeline_h} tuntia eteenpäin liikkuvan tuulen, sateen ja lämpötilan."
      items:
        - "Ilmatieteen laitoksen sadetutka Suomessa"
        - "Lähtöajan kanssa aikajana hyppää matkasi päivään"
        - "Aallot ovat arvio tuulesta, eivät aaltoennuste"
      pins:
before:
  heading: "Onko paluusuunnitelma selvä?"
  lede: "Katso vielä Ilmatieteen laitoksen tuulivaroitukset ja kerro jollekulle reittisi ja arvioitu paluuaika."
  note: "Polku ei tunne virtauksia, yksityisiä rantoja eikä kaikkia kiviä, ja syvyydet ovat tiedossa vain osasta järviä. Käytä virallisia karttoja ja pidä tähystystä."
device:
  label: "Poju, oppaasi"
  name: "POJU · KENTTÄOPAS"
  hide: "Piilota"
  show: "Näytä Poju"
  steps:
    - step: "alku"
      state: "waving"
      say: "Moi, olen Poju! Käydään yhdessä läpi, miten melontareitti suunnitellaan Polussa."
      read:
        - ["Laji", "Melonta"]
        - ["Paikka", "Helsinki"]
        - ["Reitti", "1,41 km"]
    - step: "askel-1"
      state: "review"
      say: "Aloitetaan rannasta. Veden yli piirretty reitti kiertää kaislikot, kivet ja matalikot, jotka Polku tuntee."
      read:
        - ["Tila", "Over water"]
        - ["Syvin", "14,5 m"]
        - ["Merkit", "Väylävirasto"]
    - step: "askel-2"
      state: "waiting"
      say: "Väylä edessä. Tarkista liikenne ennen kuin päätät ylityksestä."
      read:
        - ["Tarkista", "1"]
        - ["Väylä", "km 0,6"]
        - ["Kantoa", "0 m"]
    - step: "askel-3"
      state: "failed"
      say: "Huh, tuulta 9,6 m/s ja puuskissa 13,5. Vastatuulta 93 % matkasta: tämä on kokeneille."
      read:
        - ["Tuuli", "9,6 m/s S"]
        - ["Puuskat", "13,5 m/s"]
        - ["Vastatuuli", "93 %"]
    - step: "askel-4"
      state: "review"
      say: "Sadetutka ja tuuli liikkuvat kartalla tunti kerrallaan. Valitse lähtö, kun sää on puolellasi."
      read:
        - ["Aikajana", "48 h"]
        - ["Tutka", "Ilmatieteen laitos"]
        - ["Askel", "1 h"]
    - step: "lahto"
      state: "jumping"
      say: "Kerro jollekulle reittisi ja paluuaikasi. Katso vielä tuulivaroitukset. Hyvää retkeä!"
      read:
        - ["Reitti", "kerro jollekulle"]
        - ["Paluuaika", "sovi"]
        - ["Varoitukset", "tarkista"]
---
