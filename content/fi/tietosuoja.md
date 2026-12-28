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

Asetuksesi, tallennetut reittisi, kartalla oleva reitti, kymmenen viimeisintä tallentamatonta reittiäsi, välimuistiin haettu data ja offline-alueet pysyvät selaimesi tallennustilassa.

Siellä pysyvät myös aktiviteetit, jotka lisäät kohtaan **Missä olen käynyt**. Polku lukee ne laitteellasi eikä lähetä niitä minnekään. Kun lisäät ne ensimmäisen kerran, kartta siirtyy sinne, missä olet käynyt eniten, joten kartta- ja sääpalvelut näkevät sen alueen samoin kuin minkä tahansa muun, jota katsot. Myös aktiviteetteihisi perustuvat reittiehdotukset lasketaan laitteellasi. Open-Meteo saa lähtöpaikan, jotta Polku tietää, onko siellä satanut: noin {weather_area_km} kilometrin tarkkuudella, jos Polku ottaa sen aktiviteeteistasi, ja noin kilometrin tarkkuudella, jos valitset sen itse tai se on reittisi lähtö. Vesillä sääpalvelut saavat reitin alueen noin {weather_cell_km} kilometrin tarkkuudella. Aktiviteettejasi ne eivät saa koskaan. Kun Polku ehdottaa vesireittejä, se hakee kartan vesipalveluista myös ne karttaruudut, joiden läpi ehdotukset kulkevat. Kun otat ehdotuksen käyttöön, se on reitti siinä missä muutkin, joten sen pisteet voivat mennä reitityspalvelimelle.

Jos jaat reitin linkkinä, linkissä on koko reitti: sen pisteet ja viivat, tauot ja yöpymiset, vältettävät paikat, aikasi ja reitin nimi, jos olet itse kirjoittanut sen. Omia muistiinpanojasi linkissä ei ole. Paikan linkissä on paikan koordinaatit ja nimi. Ne näkee jokainen, jolla on linkki. Kun joku avaa linkin, osoitteen näkee myös Cloudflare, jonka kautta polkumap.com tulee selaimeen.

Kun kuljet reitin **Matkaan**-toiminnolla, retkesi tallentuu laitteellesi kohtaan **Missä olen käynyt**: missä ja milloin kuljit, reitille tulosta sen loppuun asti. Se pysyy siellä, kunnes poistat sen, eikä Polku lähetä sitä minnekään.

## Sivulatausten laskeminen

Cloudflare Web Analytics laskee polkumap.comissa sivujen lataukset ja niiden nopeuden. Se saa sivun osoitteen ilman reittiä ja kartan sijaintia, latausajat ja selaimen version, eikä se tallenna laitteellesi mitään.

## Vikojen laskeminen

Polku laskee polkumap.comissa, kuinka usein kukin datapalvelu vastasi tai epäonnistui, jotta sen tekijä näkee, mikä ei toimi. Yksi pieni pyyntö vie luvut ja sovelluksen version Polun omaan palveluseurantaan (status.polkumap.com, Cloudflaressa), kun poistut sivulta tai vaihdat välilehteä, enintään kymmenen minuutin välein. Palveluseuranta lisää lukuihin maan, josta pyyntö tuli. Pyynnössä ei ole sijaintia eikä reittiä. IP-osoitettasi käytetään vain rajaamaan, montako tällaista pyyntöä samasta osoitteesta voi tulla minuutissa, eikä sitä tallenneta. Päivän summat palvelun, maan ja version mukaan säilyvät {source_watch_days} päivää.

## Datapalvelut

Polku kysyy tietoja suoraan palveluilta, jotka on lueteltu sivulla [Aineistot, lähteet ja lisenssit]({{< relref "aineistot-ja-lisenssit" >}}). Ne näkevät IP-osoitteesi ja sen kartan alueen tai ne reitin koordinaatit, joita ne tarvitsevat vastatakseen.

### Reitit

Kun reitti lasketaan laitteellasi, laskemista varten ei lähetetä mitään. Selaimesi hakee vain reititysdataa alue kerrallaan, {routing_area_deg}° leveyttä ja pituutta (noin {routing_area_w_km} × {routing_area_h_km} km), eikä pyynnössä ole koskaan sijaintia.

Muut reitit laskee Polun oma reitityspalvelin (route.polkumap.com, Cloudflaren kautta). Se saa reitin pisteet ja vältettävät paikat samalla tavalla kuin julkinen BRouter saisi. Palvelin ei pidä lokia reiteistä eikä osoitteista, eikä mitään tallennu matkalla välimuistiin. Jos se on hidas, täynnä tai ei voi laskea reittiä, Polku kysyy samaa reittiä brouter.de-palvelimelta, ja jos BRouter ei vastaa tai ei löydä reittiä, Valhallalta. Jos valitset **Asetukset → Tietolähteet → Missä reitit lasketaan → Tällä laitteella**, maareittejä ei lähetetä millekään reitityspalvelimelle.

Polkua on helpompi parantaa, kun tietää, missä sitä käytetään ja miten sillä suunnitellaan reittejä. Siksi Cloudflare laskee jokaisen reitityspalvelimelle menevän pyynnön ja säilyttää luvut {route_count_months} kuukautta. Se laskee nämä asiat:

- {routing_area_deg}°:n alue, jolta reitti alkaa
- reitin profiili ja reittityyli
- pyynnön laji: reitti, sen tarkistus, toinen vaihtoehto, reittipisteen vetämisen aikana laskettu viiva tai lenkin viiva
- reitin pituus linnuntietä sekä sen pisteiden ja vältettävien paikkojen määrä
- palvelimen käyttämä aika, vastannut reititin ja vastauksen tilakoodi
- tuliko pyyntö polkumap.comista, kehitteillä olevasta kopiosta, skriptistä vai muulta sivustolta

Tarkempaa pistettä, osoitetta tai muuta selaimesi tietoa ei lasketa, eikä laitteeltasi lueta sitä varten mitään. Lukuja ei käytetä markkinointiin eikä ihmisten erottamiseen toisistaan.

Kun avaat suunnittelijan tai teet ensimmäisen reitin, joka tarvitsee palvelinta, Polku kysyy siltä, millä alueilla se reitittää, ja kysyy sitä välillä uudelleen. Näin ensimmäistä reittiä ei tarvitse odottaa yhteyden takia. Kysymyksessä ei ole sijaintia.

Kun siirrät tallentamasi jäljen poluille, Polku hakee reititysdataa jäljen varrelta noin {track_square_w_km} × {track_square_h_km} kilometrin ruutuina. Itse jälkeä ei lähetetä. Kun avaat **Ehdota reittejä**, Polku hakee heti samanlaisia ruutuja lähtöpaikan ympäriltä. Niistä voi päätellä suunnilleen, miltä seudulta lähdet, mutta ei tarkkaa lähtöpaikkaa.

### Kartta

Palvelut, joista kartan ruudut tulevat, näkevät, mitä ruutuja selaimesi hakee, ja siitä suunnilleen, mitä aluetta katsot. Kun kartta piirtää puiden varjot, Source Cooperativen palvelin näkee samalla tavalla, mitä osia puiden korkeustiedostoista selaimesi lukee.

Polun oma data tulee osoitteesta data.polkumap.com, joka on Cloudflare R2:ssa. Sieltä tulevat myös kopiot muiden aineistoista, kuten Maanmittauslaitoksen kartasta ja maastosta. Cloudflare näkee, mitä näistä tiedostoista selaimesi lukee, mutta ei koskaan sijaintiasi. Se säilyttää otoksen pyynnöistä sivuston analytiikassa noin kuukauden, eikä täyttä lokia ole. Otoksesta näkyy suunnilleen, mikä alue on ollut kartalla tai suunnitteilla.

### Haku

Haku lukee hakemistoaan laitteellasi. Niistä tiedostoista, jotka selaimesi hakee sitä varten, Cloudflare voi päätellä kirjoittamasi sanan ensimmäiset kirjaimet ja hyvin yleisestä sanasta kartan alueen noin {search_area_km} kilometrin tarkkuudella, mutta ei koskaan sanoja. Kun hakemisto ei riitä, Polku kysyy Photonilta, joka saa hakusanat ja kartan keskipisteen noin kilometrin tarkkuudella. LIPAS, Suomen liikuntapaikkojen tietokanta, saa jokaisen vähintään kolmikirjaimisen haun sanat ja laajan alueen kartan keskipisteen ympäriltä.

### Polut ja paikat OpenStreetMapista

Suomessa, Ruotsissa, Norjassa ja Virossa tiedot poluista ja paikoista tulevat Polun omasta kopiosta. Muualla Polku kysyy niitä QLeveriltä ja Overpassilta, jotka saavat jokaisen haettavan karttaruudun alueen. Ruudut ovat noin {osm_tile_min_km}–{osm_tile_max_km} kilometriä leveitä, ja QLever voi saada niitä kerralla enintään {qlever_tiles_w} × {qlever_tiles_h}. Laskettelurinteitä, hissejä ja vuoristomajoja kysytään niiltä kaikkialla. Overpassilla on useita palvelimia. Polku kysyy saksalaisen FOSSGISin ja itävaltalaisen Private.coffeen palvelimilta, usein molemmilta yhtä aikaa.

Kun napautat karttaa ja paikan kortti aukeaa, LIPAS saa pienen alueen kohdan ympäriltä, ja vesillä Traficom saa kohdan syvyyttä varten. Näiden neljän maan ulkopuolella järven, puiston tai luontoalueen napautus lähettää kohdan Overpassille. Suon tai muun kosteikon napautus voi lähettää sen myös näissä neljässä maassa, jotta kortti voi kertoa kosteikon nimen ja tyypin.

**Yöpaikkoja lähellä** lähettää LIPASille alueen {sleep_radius_km} kilometrin säteellä yöpymispaikasta, ja näiden neljän maan ulkopuolella sen saa myös QLever tai Overpass. **Kaikki OpenStreetMapin tiedot** lähettää kortilla olevan tien tai paikan OpenStreetMap-numeron tai kohdan, jota napautit.

**Reitin varrella** ja reitin seuraaminen **Matkaan**-painikkeella lähettävät näiden neljän maan ulkopuolella QLeverille tai Overpassille ne noin {along_square_km} kilometrin levyiset karttaruudut, joiden läpi reitti kulkee. Suomessa LIPAS saa alueen reitin ympäriltä, kun olet vesillä tai kun Polun oma kopio laavuista ei aukea. Itse reittiä ei lähetetä kummallekaan.

Näiden neljän maan ulkopuolella Overture Maps antaa aidat, portit ja polkujen nimet jo ennen muita tietoja. Sen palvelimet, Amazon ja Cloudflare, näkevät, mitä osia sen tiedostoista selaimesi lukee. Siitä selviää muutaman kilometrin levyinen alue, ei koskaan sijaintiasi.

### Junat, bussit ja katunäkymä

Kun **Junat** on päällä tai aseman kortti on auki, Fintraffic saa pyynnön kaikista Suomen matkustajajunista kerralla, jos kartalla näkyy Suomea, ja Entur kaikista Norjan junista, jos kartalla näkyy Norjaa. Aseman tai junan tiedot haetaan, kun avaat sen kortin. Jos asema on reittisi varrella, samalla kysytään junia reitin lähtöpaikan lähellä olevalle asemalle. Kun valmis reitti päättyy aseman lähelle ja **Junat** on päällä, Polku hakee sieltä lähtevät junat siitä kellonajasta, jolloin sinun on määrä olla siellä. Palvelut näkevät, mitä asemia ja junia haetaan ja mihin aikaan, mutta eivät sijaintiasi eivätkä reittiäsi.

Bussi- ja raitiovaunupysäkin aikataulu tulee Polun omasta kopiosta, kun avaat pysäkin kortin. Cloudflare näkee, minkä alueen aikatauluja luetaan, mutta ei, mitä pysäkkiä katsot.

Tien kortin **Katso ympärille** avaa Googlen Street View'n uuteen välilehteen. Google saa kohdan koordinaatit vasta, kun painat sitä.

### Sää ja liikkuva vesi

Reittisi ja Polun ehdottamien reittien säätä varten sääpalvelut saavat pisteitä niiden varrelta.

Yläpalkki näyttää kartalla olevan alueen sään, ja sitä varten sääpalvelu saa kartan keskipisteen noin {weather_area_km} kilometrin tarkkuudella. Kun kartta seuraa sinua, se on alue, jossa olet. Kerran päivässä Open-Meteo saa saman pisteen myös alueen aikavyöhykettä varten, paitsi Suomessa ja joissakin muissa Euroopan maissa. Sään saa pois kohdasta **Asetukset → Kartta ja suunnittelu → Sää yläpalkissa**.

Kun **Sää** on auki ja osoitat jotakin paikkaa tai pysäytät kartan sen kohdalle, sääpalvelu saa ennusteruudun, johon paikka kuuluu, eikä tarkkaa kohtaa. Ruutu on noin {weather_cell_km} kilometriä leveä. Samalla tavalla Polku kysyy, onko katsomassasi paikassa lunta, jos lähellä ei ole lumiasemaa. Salamat haetaan näytöllä olevalta alueelta asteen kymmenesosan tarkkuudella. Kun **Sade** tai **Pilvet** on päällä, Ilmatieteen laitos saa myös kartan alueelta tasavälisiä pisteitä tarkempaa ennustetta varten.

Jos reittisi kulkee avomerellä, sen aallokkoa kysytään Ilmatieteen laitokselta noin {sea_square_km} kilometrin levyisinä ruutuina, ja Amazonin palvelin näkee, mitä osia Saksan sääpalvelun aaltoennusteesta selaimesi lukee. Kun napautat järveä tai jokea, Open-Meteo saa kohdan noin {weather_area_km} kilometrin tarkkuudella ja sen korkeuden, jotta Polku voi arvioida, onko vesi jäässä. Loppukesällä tätä ei yleensä kysytä.

**Liikkuva vesi** hakee kartan alueen aallot, virtaukset ja joet, kun kartta on pysähtynyt. Ilmatieteen laitos saa pisteitä eri puolilta näkymää, Open-Meteo näkymän ennusteruutuja ja muutaman yksittäisen paikan, ja Yhdysvalloissa USGS Water Data saa näkymän alueen puolen asteen tarkkuudella. Open-Meteon aaltoennusteiden ja Copernicus Marinen palvelimet näkevät, mitä osia niiden tiedostoista selaimesi lukee, ja siitä selviää suunnilleen, missä kohdassa kartta on. Suomen ympäristökeskus ja SMHI lähettävät kumpikin kaikki maansa jokiasemat kerralla, ja sen jälkeen ne saavat näkymässä olevien asemien numerot, samoin kuin USGS Water Data. Kun saat vesireitin valmiiksi, Suomen ympäristökeskus saa sen vesialueen noin {paddle_area_km} kilometrin tarkkuudella, ja molemmat saavat reitin varrella olevien asemien numerot. **Liikkuvan veden** saa pois **Karttatasoista**.

### Varoitukset ja suljetut alueet

Suomen, Ruotsin, Norjan, Saksan, Itävallan, Ranskan ja Irlannin säävaroitukset tulevat koko maasta kerralla, joten varoituspalvelut eivät tiedä, minne olet menossa. Kanadassa palvelu saa reitin ympäriltä alueen, joka on pyöristetty kokonaisiin asteisiin. Yhdysvalloissa NOAA saa reitin tai kartan alueen neljännesasteen tarkkuudella sekä alueen ennustealueiden tunnukset.

Sotilasalueita ja ampuma-alueita varten **Huomiot** kysyy QLeveriltä tai Overpassilta niitä ruutuja, joiden läpi reittisi kulkee. Suomessa ne ovat noin {military_square_km} kilometriä leveitä. Eläinten takia suljettuja alueita varten Sveitsin palvelu saa noin {closed_square_w_km} × {closed_square_h_km} kilometrin ruudut ja Norjan palvelu yhden asteen ruudut. Itse reittiä mikään niistä ei saa. Kartalla olevan alueen ruudut haetaan samalla tavalla, kunnes otat **Eläinten takia suljetut alueet** pois **Karttatasoista**.

### Yhdysvalloissa

Kun **Yleiset maat (USA)** on päällä, ArcGIS saa kartan alueen ja kohdan, jota napautat. Pyöräreittejä varten **Huomiot** lähettää ArcGISille alueen reittisi ympäriltä asteen kymmenesosan tarkkuudella, ja Yhdysvaltain metsähallinto Forest Service saa ne karttaruudut, joiden läpi reitti kulkee. Kun **Jokien virtaama (USA)** on päällä, USGS Water Data saa kartan alueen samalla tarkkuudella, ja jos pyydät asemia reitin varrelta, alueen, jonka läpi melot.

## Sijaintisi

Tarkkaa sijaintiasi käytetään laitteellasi, ja se lähetetään vain, kun pyydät jotakin sieltä, missä olet. Lenkki kohdasta **Oma sijainti** alkaa sijainnistasi noin metrin tarkkuudella, jotta lähtö voidaan reitittää kuten mikä tahansa reittipiste. Myös **Ehdota reittejä** aloittaa sijainnistasi, jos mikään reitti ei ole auki, sijaintisi on päällä ja olet itse kartalla näkyvällä alueella. Ensimmäisellä käynnillä se tekee niin, missä ikinä oletkin, jos et ole siirtänyt karttaa ja selain antaa Polun jo nähdä sijaintisi. Samoin käy, jos painat **Näytä sijaintini** ennen kuin ehdotuksia on tehty etkä ole itse valinnut lähtöpaikkaa.

Kun avaat **Ehdota reittejä**, lähtöpaikkaa ei vielä lähetetä minnekään. Kun painat **Ehdota 3 reittiä**, reitityspalvelin saa sen vain, jos laitteesi ei pysty laskemaan ehdotuksia itse, jos alueen reititysdata ei ehdi laitteellesi ajoissa tai jos olet valinnut asetuksista, että reitit lasketaan palvelimella. Jos valitset suunnan tuulen mukaan, sääpalvelu saa ennusteruudun, johon lähtöpaikka kuuluu. Jos otat ehdotuksen käyttöön, lähtöpaikka jää reittiin. Käyttöön ottamasi tai kartalla vetämäsi ehdotuksen pisteet voivat mennä reitityspalvelimelle samoin kuin minkä tahansa muun reitin pisteet. Polku muistaa myös viimeisimmän lähtöpaikan laitteellasi, jotta se voi aloittaa siitä seuraavalla kerralla.

Sijaintisi tulee reittiin samalla tavalla, kun painat paikan kortista **Reitti tänne** tai lisäät reittiin haun kohdan **Oma sijainti**. Open-Meteo saa reitin ja ehdotusten lähdön noin kilometrin tarkkuudella, jotta Polku tietää, onko siellä satanut. Myös **Kuinka pitkälle pääsen?** aloittaa sijainnistasi, jos mikään reitti ei ole auki ja selain on jo antanut Polun nähdä sijaintisi. Se lasketaan laitteellasi, mutta Open-Meteo saa lähdön noin kilometrin tarkkuudella sadetta varten, ja talvella sääpalvelu saa sen ennusteruudun lunta varten.

Kun seuraat reittiä **Matkaan**-painikkeella, sijaintiasi verrataan reittiin omalla laitteellasi. Selaimesi muistaa, missä olet kulkenut ja milloin, jotta Polku voi jatkaa siitä, jos lataat sivun uudelleen. Nämä tiedot pysyvät laitteellasi. Jos poikkeat reitiltä ja painat **Reitti tästä**, reitityspalvelin saa tarkan sijaintisi ja kohdan, jossa palaat reitille. Kumpaakaan ei lähetetä, jos olet valinnut asetuksista, että reitit lasketaan **Tällä laitteella**.

**Missä olet · 112** säilyttää viimeisimmän sijaintisi laitteellasi ja näyttää sitä enintään tunnin. Se muistaa myös viimeksi lukemansa tien ja paikan nimen. **Jaa sijainti** laittaa koordinaattisi viestiin, ja valitset itse, kenelle sen lähetät. Jos painat lähintä tietä eikä alueen reititysaineisto ole laitteellasi, reitityspalvelin saa tarkan sijaintisi kävelyreittiä varten.

Kun kartta seuraa sinua, kartta- ja sääpalvelut näkevät alueen, jolla olet, mutta eivät koskaan tarkkaa kohtaa. Niin kauan kuin sijaintisi on päällä, Polku hakee kartan ja reititysaineiston ympäriltäsi aina kilometrin välein. Lähihaku etsii paikkoja sijaintisi läheltä, jos se on päällä ja näkyy kartalla, ja muuten kartan keskipisteen läheltä. Kun lisäät reittiin seuraavaa paikkaa, haetaan reitin lopun läheltä. Jos haet esimerkiksi kahvilaa, Photon saa tämän pisteen noin kilometrin tarkkuudella ja LIPAS laajan alueen sen ympäriltä. Lähintä vettä, suojaa tai vessaa ei kysytä Photonilta. Suomessa LIPAS saa silloin alueen pisteen ympäriltä, mutta vain jos Polun oma kopio ei aukea. Suomen, Ruotsin, Norjan ja Viron ulkopuolella QLever tai Overpass saa pistettä ympäröivät karttaruudut, jotka ovat noin {along_square_km} kilometrin levyisiä. Laivojen tiedot käyttävät aina kartan likimääräistä keskipistettä.

Kun avaat Polun ensimmäisen kerran, se arvaa laitteesi aikavyöhykkeestä tai kielestä, mistä kohdasta kartta avataan. Sitä varten ei lähetetä mitään.
