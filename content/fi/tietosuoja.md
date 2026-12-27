---
title: "Tietosuoja: mitä Polku säilyttää ja mitä se lähettää | Polku"
description: "Polku ei tarvitse tiliä eikä käytä evästeitä. Mitä jää laitteellesi, ja mitä Polku lähettää, kenelle ja miksi."
translationKey: "privacy"
layout: "plain"
kind: "Polku"
h1: "Tietosuoja"
lede: "Polku toimii selaimessasi ilman tiliä ja evästeitä. Tässä kerrotaan, mitä jää laitteellesi ja mitä lähetetään, kenelle ja miksi."
---

## Mitä jää laitteellesi

Asetuksesi, tallennetut reittisi, suunnittelijassa oleva reitti, välimuistiin haettu data ja offline-alueet pysyvät selaimesi tallennustilassa.

Kun kuljet reitin **Matkaan**-toiminnolla, retkesi tallentuu laitteellesi kohtaan **Missä olen käynyt**: missä ja milloin kuljit, reitille tulosta sen loppuun asti. Se pysyy siellä, kunnes poistat sen, eikä Polku lähetä sitä minnekään.

## Sivulatausten laskeminen

Cloudflare Web Analytics laskee polkumap.comissa sivujen lataukset ja niiden nopeuden. Se saa sivun osoitteen ilman reittiä ja kartan sijaintia, latausajat ja selaimen version, eikä tallenna laitteellesi mitään.

## Vikojen laskeminen

Polku laskee polkumap.comissa, kuinka usein kukin datapalvelu vastasi tai epäonnistui, jotta sen tekijä näkee, mikä ei toimi. Kun poistut sivulta, enintään kymmenen minuutin välein sivun ollessa auki, yksi pieni pyyntö vie luvut ja sovelluksen version Polun omaan palveluseurantaan (status.polkumap.com, Cloudflaressa), joka lisää niihin maan, josta pyyntö tuli. Pyynnössä ei ole sijaintia eikä reittiä. IP-osoitettasi käytetään vain rajaamaan, montako tällaista pyyntöä samasta osoitteesta voi tulla minuutissa, eikä sitä tallenneta. Päivän summat palvelun, maan ja version mukaan säilyvät {source_watch_days} päivää.

## Datapalvelut

Polku kysyy tietoja suoraan datapalveluilta, jotka on lueteltu [Tietoa Polusta]({{< relref "tietoa" >}}) -sivulla. Ne saavat IP-osoitteesi sekä kartan alueen tai reitin koordinaatit, joita ne tarvitsevat vastatakseen.

- **Reititysdata** haetaan alueittain, {routing_area_deg}° leveys- ja pituuspiirejä kerrallaan (noin {routing_area_w_km} × {routing_area_h_km} km), eikä koskaan sijainnin kanssa. Laitteellasi laskettu reitti ei lähetä mitään.
- **Polun oma reitityspalvelin** (route.polkumap.com, Cloudflaren kautta) saa reitin pisteet, kun se laskee reitin, samoin kuin julkinen BRouter saisi. Palvelin ei kirjaa reittejä eikä osoitteita, eikä mitään tallenneta matkalla välimuistiin. Jotta Polkua voi parantaa siellä, missä ja miten reittejä suunnitellaan, Cloudflare laskee jokaisen palvelimelle menevän pyynnön sen kulkiessa ohi ja säilyttää luvut {route_count_months} kuukautta. Laskuihin tulevat {routing_area_deg}°:n alue, josta reitti alkaa (noin {routing_area_w_km} × {routing_area_h_km} km), reitin profiili ja reittityyli, pyynnön laji (reitti, sen tarkistus, toinen vaihtoehto tai raahauksen tai lenkin viiva), reitin pituus linnuntietä, sen pisteiden ja vältettävien paikkojen määrä, palvelimen käyttämä aika ja se, kumpi sen reitittimistä vastasi, vastauksen tilakoodi sekä se, tuliko pyyntö polkumap.comista, kehitteillä olevasta kopiosta, skriptistä vai muulta sivustolta. Tarkempaa pistettä, osoitetta tai muuta selaimesi tietoa ei lasketa, eikä laitteeltasi lueta mitään. Lukuja ei käytetä markkinointiin eikä ihmisten erottamiseen toisistaan. Kun avaat suunnittelijan tai teet ensimmäisen reitin, joka tarvitsee palvelinta, Polku kysyy palvelimelta kerran ilman sijaintia, millä alueella se reitittää. Näin ensimmäisen reitin ei tarvitse odottaa yhteyttä.
- **data.polkumap.com** Cloudflare R2:ssa jakaa Polun reititysdatan, OpenStreetMap-datan, hakemiston sekä kopiot Maanmittauslaitoksen kartasta, maastosta, LIPASista, Digiroadista ja metsätyypeistä. Cloudflare näkee, mitä näistä tiedostoista selain lukee, mutta ei koskaan sijaintia. Se säilyttää otoksen näistä pyynnöistä sivuston analytiikassa noin kuukauden, eikä täyttä lokia ole. Reititysdatasta, OpenStreetMap-datasta ja kopioista näkyy siten suunnilleen, mikä alue on kartalla tai suunnitteilla.
- **Haku** lukee hakemistoa laitteellasi, joten haun osalta Cloudflaren näkemistä tiedostoista selviävät kirjoitetun sanan ensimmäiset kirjaimet (ja hyvin yleisestä sanasta kartan alue noin {search_area_km} kilometrin tarkkuudella), ei koskaan sanoja. Photon, jolta kysytään, kun hakemiston vastaus ei ole täydellinen, saa hakusanat ja kartan keskipisteen noin kilometrin tarkkuudella.
- **QLever ja Overpass** saavat Polun oman OpenStreetMap-datan ulkopuolella (ja patojen, pohjapatojen, sulkujen, laskettelurinteiden, hiihtohissien ja vuoristomajojen osalta kaikkialla) jokaisen pyydetyn karttatiilen alueen, noin {osm_tile_min_km}–{osm_tile_max_km} kilometriä leveän, kuten karttatiilten palvelimetkin. Polkutietoja, vesistön vaaroja, talviteitä, ruovikoita, lähteitä, tulipaikkoja ja muita vastaavia paikkoja sekä rinteitä, hissejä ja majoja varten QLever saa kerralla enintään {qlever_tiles_w} × {qlever_tiles_h} tiiltä. Toiminto **Yöpaikkoja lähellä** lähettää alueen {sleep_radius_km} kilometrin säteellä yöpymispaikasta ja **Kaikki OpenStreetMapin tiedot** kortin tien tai paikan OpenStreetMap-numeron tai napautetun kohdan.
- **Overture Maps** antaa Polun oman OpenStreetMap-datan ulkopuolella aidat, portit ja napautetun polun nimen ja leveyden jo ennen muita tietoja. Sen palvelimet, Amazon ja Cloudflare, näkevät, mitä osia sen tiedostoista selain lukee. Siitä selviää muutaman kilometrin levyinen alue: kartalla näkyvien polkutietojen tai napautetun polun karttatiili, ei koskaan sijaintiasi.
- **Liikkuva vesi** hakee kartan alueen aallot, virtaukset ja joet, kun kartta on pysähtynyt. Ilmatieteen laitos saa pisteitä eri puolilta näkymää, Open-Meteo näkymän ennustealueita ja muutaman paikan siltä ja USGS Water Data Yhdysvalloissa näkymän alueen puolen asteen tarkkuudella. Open-Meteon aaltoennusteiden ja Copernicus Marinen palvelimet näkevät, mitä osia niiden tiedostoista selain lukee. Siitä selviää suunnilleen, missä kohdassa kartta on, ei koskaan sijaintiasi. **Liikkuvan veden** saa pois päältä **Karttatasoista**.

## Sijaintisi

Tarkkaa sijaintiasi käytetään laitteellasi, ja se lähetetään vain, kun pyydät jotain sieltä, missä olet. Lenkki kohdasta **Oma sijainti** alkaa sijainnistasi noin metrin tarkkuudella, jotta lähtö reititetään kuten mikä tahansa reittipiste, ja sijainti jää reittiin, jos valitset jonkin lenkeistä. Yläpalkki näyttää kartalla olevan alueen sään. Sääpalvelu saa kartan keskipisteen noin {weather_area_km} kilometrin tarkkuudella, ja kun kartta seuraa sinua, se on alue, jossa olet. Sään saa pois päältä asetuksista. Lähihaku ja laivojen tiedot käyttävät sen sijaan kartan likimääräistä keskipistettä.
