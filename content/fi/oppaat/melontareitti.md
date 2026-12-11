---
title: "Melontareitin suunnittelu – Pojun opas | Polku"
description: "Näin suunnittelet melontareitin Polulla: reitti veden yli, laivaväylät, tuuli koko matkalle ja paluu. Maksuton, ilman tiliä."
translationKey: "guide-paddle"
layout: "guide"
open: "/?sport=paddle#13/60.155/24.97"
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
        - "Osuus polkuja pitkin, vapaalla kädellä tai veden yli"
        - "Tarkista kertoo väylän ylityksen ja ohjeen siihen"
      pins:
        - [16, 26.5, "{paddle_km} km, {paddle_min} min ja {paddle_carry_m} m kantoa. Kanto tarkoittaa matkaa, jonka kajakki kulkee maitse."]
        - [71.4, 27.5, "Over water piirtää seuraavan osuuden veden yli ja Follow paths polkuja pitkin."]
        - [49, 54, "Reitti ylittää Särkän väylän {paddle_fairway_km} km:n kohdalla. Ylitä nopeasti ja suoraan."]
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
        - [47.5, 95, "Vastatuulta {paddle_headwind_pct} % matkasta. Paluu voi olla eri tarina kuin meno."]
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
        - ["Reitti", "{paddle_km} km"]
    - step: "askel-1"
      state: "review"
      say: "Aloitetaan rannasta. Veden yli piirretty reitti kiertää kaislikot, kivet ja matalikot, jotka Polku tuntee."
      read:
        - ["Tila", "Over water"]
        - ["Syvin", "{paddle_deepest_m} m"]
        - ["Merkit", "Väylävirasto"]
    - step: "askel-2"
      state: "waiting"
      say: "Väylä edessä. Tarkista liikenne ennen kuin päätät ylityksestä."
      read:
        - ["Tarkista", "{paddle_checks}"]
        - ["Väylä", "km {paddle_fairway_km}"]
        - ["Kantoa", "{paddle_carry_m} m"]
    - step: "askel-3"
      state: "failed"
      say: "Huh, tuulta {paddle_wind_ms} m/s ja puuskissa {paddle_gusts_ms}. Vastatuulta {paddle_headwind_pct} % matkasta: tämä on kokeneille."
      read:
        - ["Tuuli", "{paddle_wind_ms} m/s S"]
        - ["Puuskat", "{paddle_gusts_ms} m/s"]
        - ["Vastatuuli", "{paddle_headwind_pct} %"]
    - step: "askel-4"
      state: "review"
      say: "Sadetutka ja tuuli liikkuvat kartalla tunti kerrallaan. Valitse lähtö, kun sää on puolellasi."
      read:
        - ["Aikajana", "{timeline_h} h"]
        - ["Tutka", "Ilmatieteen laitos"]
        - ["Askel", "{timeline_step_h} h"]
    - step: "lahto"
      state: "jumping"
      say: "Kerro jollekulle reittisi ja paluuaikasi. Katso vielä tuulivaroitukset. Hyvää retkeä!"
      read:
        - ["Reitti", "kerro jollekulle"]
        - ["Paluuaika", "sovi"]
        - ["Varoitukset", "tarkista"]
---
