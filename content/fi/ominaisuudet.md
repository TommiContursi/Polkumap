---
title: "Ominaisuudet, kartat ja reittisuunnittelu | Polku"
description: "Löydä uusia polkuja Stravan ja Garminin avulla, vertaa korkeusprofiileja ja suunnittele melontareitti aallokon mukaan. Katso kartat, reittisää ja offline-reititys."
translationKey: "features"
layout: "features"
kind: "Ominaisuudet"
h1: "Polun ominaisuudet"
lede: "Polussa voit suunnitella samalla kartalla pyörälenkin, vaelluksen tai melontaretken. Vertaa reittejä, tarkista sää korkeusprofiilista ja lataa kartta reititystietoineen puhelimeen. Kaikki ominaisuudet ovat käytössäsi maksutta ilman käyttäjätiliä."
hero:
  shot: "weather.webp"
  alt: "Gravel-reitti Savonlinnasta Punkaharjulle Polun kartalla. Sääkortissa päivän sää näkyy yhtenä kuvana reitin mäkien päällä: pilvet, tuuli ja sadekuuro silloin, kun olet niiden kohdalla."
guides: ["/oppaat/reitin-suunnittelu", "/oppaat/reittigeneraattori", "/oppaat/reitin-saa", "/oppaat/offline-kartta", "/oppaat/uusia-polkuja", "/oppaat/melontareitti", "/oppaat/elava-maa", "/oppaat/merikartta", "/oppaat/saakartta"]
topicsLabel: "Aiheet"
topics: [maps, planning, suggestions, weather, water, alerts, offline, transport, following, places, winter, files, light]
end: "Suunnittele ensimmäinen reittisi"
---

## Reittigeneraattori ja kolmen lenkin vertailu {#kolme-hyvää-lenkkiä-mistä-tahansa}

Valitse **Ehdota reittejä** ja anna lenkille lähtöpaikka, laji ja tavoiteaika tai matka. Voit valita myös suunnan tai paikan, jossa haluat käydä. Pyörälenkille voit lähteä vastatuuleen, jotta paluumatkalla olisi myötätuuli.

Polku voi laskea omalla laitteellasi satoja tai tuhansia lenkkejä OpenStreetMapin teitä ja polkuja pitkin. Maastopyöräilyssä ja polkujuoksussa se suosii polkuja, gravelilla sorateitä ja maantiepyöräilyssä päällystettyjä teitä. Se vertaa lenkkejä myös sen perusteella, kuinka lähelle tavoiteaikaa ne osuvat ja kuinka paljon joutuisit kulkemaan samaa reittiä kahteen kertaan. Kartalle se valitsee kolme toiveitasi parhaiten vastaavaa, keskenään erilaista ehdotusta.

Valitse **Vertaa**, niin näet korkeusprofiilit samassa mittakaavassa. Voit tarkistaa esimerkiksi, kuinka pitkä osuus kullakin lenkillä on vaikeinta polkua. Vedä reitti kartalla haluamasi polun kautta, niin matka, aika ja nousumetrit päivittyvät. [Reittigeneraattorin oppaassa](/fi/oppaat/reittigeneraattori/) näet myös, miten säilytät suosikkisi ja haet sen rinnalle uusia vaihtoehtoja.

{{< shot src="roundtrip.webp" alt="Kolme ehdotettua maastopyörälenkkiä Polun kartalla. Vieressä olevassa listassa on jokaisen pituus, aika, nousumetrit ja pieni profiili." >}}

## Reittisää korkeusprofiilissa ja lähtöajan vertailu {#sää-siellä-missä-silloin-olet}

Polku arvioi ensin, milloin saavut reitin eri kohtiin, ja hakee jokaiselle osuudelle sen ajankohdan sääennusteen. Jos vastatuuli hidastaa menoa, Polku laskee saapumisajat uudelleen ja tarkistaa ennusteet uusille kellonajoille.

Valitse reittikortista **Lähtö nyt**. Korkeusprofiilin yllä näet, missä kohtaa matkaa sataa, mistä suunnasta tuulee ja milloin tulee pimeää. Vedä aikajanaa sivusuunnassa vertaillaksesi lähtöaikoja tai käännä reitti ja vertaa vastatuuleen ajettavia kilometrejä.

Polku merkitsee päivän suositellun lähtöajan. Se jättää suosituksista pois ajat, jolloin reitille on ennustettu ukkosta tai osuisit vakavan säävaroituksen alueelle. Ennuste ulottuu {forecast_days} päivän päähän, ja sen epävarmuus kasvaa etenkin ensimmäisten kolmen päivän jälkeen. [Katso, miten lähtöaikoja vertaillaan.](/fi/oppaat/reitin-saa/)

{{< shot src="weather.webp" alt="Gravel-reitti Savonlinnasta Punkaharjulle Polun kartalla. Sääkortissa päivän sää näkyy yhtenä kuvana reitin mäkien päällä: pilvet, tuuli ja sadekuuro silloin, kun olet niiden kohdalla." >}}

## Strava- ja Garmin-historia, uudet polut ja omat nousuajat {#polut-joilla-en-ole-vielä-käynyt}

Tuo Stravasta tai Garminista koko liikuntahistoriasi yhtenä zip-tiedostona. Näet kartalta kulkemasi tiet ja polut. Mitä useammin olet kulkenut samaa polkua, sitä kirkkaampana se erottuu.

Kun valitset reittigeneraattorissa **Minulle uutta**, Polku suosii teitä ja polkuja, joilla et ole vielä käynyt. Voit säätää, kuinka paljon reitti saa pidentyä uusien polkujen takia. Jokaisesta ehdotuksesta näet uusien osuuksien prosenttiosuuden.

Polku tunnistaa tutun nousun myös kokonaan uudelta reitiltä. Jos olet noussut saman mäen aiemmin samalla lajilla, näet korkeusprofiilista parhaan ja tavallisen nousuaikasi. Voit myös käyttää aiemman lenkin vauhtia saman lajin uusien reittien matka-aikojen arviointiin.

Liikuntahistoria käsitellään ja säilytetään laitteellasi. Tuontia on testattu tätä varten luoduilla tiedostoilla, joista suurimmassa oli {history_test} suoritusta. [Näin tuot liikuntahistoriasi Polkuun.](/fi/oppaat/uusia-polkuja/)

## Melontareititys, matalikot ja aallonkorkeus {#millaiset-aallot-selällä-on-kun-olen-siellä}

Polku arvioi järvien ja saariston aallokkoa mittaamalla sadan metrin välein, kuinka pitkälle avovettä riittää eri suuntiin, enintään {waves_open_water_km} kilometriin asti. Laskennassa käytetään tuulen suuntaa ja nopeutta siihen aikaan, kun saavut kyseiseen kohtaan. Varoitusrajat riippuvat siitä, melotko merikajakilla, kanootilla vai SUP-laudalla. Itämerellä ja suuressa osassa Euroopan merialueita Polku käyttää avovedellä meriennustetta, jossa on mukana myös maininki.

Reititys huomioi kartoitettuja kiviä ja matalikoita. Suomessa Polku voi kiertää myös vedenpinnan alle jääviä kiviä, jos kiertomatka on lyhyt. Padon kohdalla se etsii kantotaivalta läheisiä polkuja ja rauhallisia teitä pitkin. Malli ei huomioi virtauksia eikä vuorovettä, eikä Polku korvaa virallista merikarttaa. [Suunnittele melontareitti vaihe vaiheelta.](/fi/oppaat/melontareitti/)

{{< shot src="water.webp" alt="Melontareitti Polun kartalla Kaivopuistosta Suomenlinnaan, suoraan saarten välisen väylän yli." >}}

## Juoksu- ja pyöräilyreitit ajan mukaan {#kaksi-tuntia-aikaa-eikä-mitään-suunnitelmaa}

Valitse **Kuinka pitkälle pääsen?** ja anna menomatkan kesto, koko lenkin kesto tai kellonaika, jolloin haluat olla takaisin lähtöpaikassa. Saavutettavuuskartta näyttää, minne asti ehdit alueen teitä ja polkuja pitkin. Voit napauttaa mitä tahansa korostettua polkua ja suunnitella lenkin sen kautta.

Polku laskee matka-ajat omalla laitteellasi. Laskelmaan vaikuttavat oma vauhtisi, laji, reittityyli, alusta ja korkeuserot sekä talvella lumitilanne lähtöpaikalla. Taukoja ja tuulta ei lasketa mukaan, eikä reiteillä käytetä lauttoja. [Katso, mitkä polut ovat eri pituisilla lenkeillä ulottuvillasi.](/fi/#reach-h)

## MTB-polkujen tekninen vaikeus ja nousuvaikeus {#pääseekö-tuon-mäen-ylös-polkemalla}

Tekninen vaikeus kertoo esimerkiksi siitä, miten kivikkoista tai juurakkoista polulla on. Nousuvaikeus kertoo, kuinka vaativa sama polku on ajaa ylämäkeen. Kun nousuvaikeutta ei ole merkitty OpenStreetMapiin, Polku arvioi sen korkeusaineistosta, polun pinnasta ja teknisestä vaikeudesta. Polku lukee korkeustietoja muutaman metrin välein, joten lyhytkin jyrkkä nousu erottuu pitkästä loivasta mäestä. Valitse karttatasoista polkujen väriksi **Nousu**.

Suomessa laitteesi vertaa Maanmittauslaitoksen polkuja OpenStreetMapiin. Kun lähennät karttaa, näet ohuella katkoviivalla polut, jotka löytyvät vain Maanmittauslaitoksen aineistosta. Voit piirtää reitin näille poluille käsin. Automaattinen reititys ei käytä niitä. [Tutustu maastopyöräkartan merkintöihin.](/fi/maastopyoraily/)

{{< shot src="uphill.webp" alt="Metsäisen mäen polut 3D:nä Polun kartalla, värit kertovat ylämäen vaikeuden pyörällä." >}}

## Maastokartat Suomessa ja ulkomailla

Polussa on {base_maps} karttapohjaa. [Polkukartalta](/fi/polkukartta/) näet myös pienet metsäpolut ja niiden vaikeusluokat. Suomessa voit valita pohjakartaksi Maanmittauslaitoksen maastokartan ja Norjassa Norgeskartin. Valitse **Maan oma kartta**, niin näet esimerkiksi Ranskan ja Sveitsin maastokartat vierekkäin. [Katso maat ja offline-kartat.](/fi/oppaat/maastokartat/)

{{< shot src="country-maps.webp" alt="Neljä virallista maastokarttaa 3D:nä peräkkäin: Ranska, Norja, Yhdysvallat ja Suomi." >}}

## Elävä maa ja maapallo

Valitse **Tasot** ja **Elävä maa**. Kun loitonnat karttaa, näet samalla kertaa, missä aurinko on laskemassa ja missä pilvipeite jo väistyy. Voit pyörittää maapalloa ja lähentää sen jälkeen suoraan haluamallesi tunturille. Myös muille karttapohjille voi lisätä lumipeitteen, pilvet ja sateen. [Kokeile maapalloa ja reitin ylilentoa.](/fi/oppaat/elava-maa/)

{{< shot src="earth-layers.webp" alt="Sama maapallo neljästi. Ensin lähtee yö, sitten pilvet ja lopuksi lumi, kunnes jäljellä on pelkkä ilmakuva." >}}

## Merikartta ja järvien syvyysalueet

Polun [merikartalla](/fi/oppaat/merikartta/) matala vesi näkyy sinisenä ja syvä valkoisena. Suomessa ja Kanadan Ontariossa voit korostaa järvien matalikot myös viivoina ja pisteinä. Kun lähennät Suomen merialueille, näet syvyyslukemat suoraan syvyyskäyrillä. Jos haluat katsoa virallista karttaa, valitse **Traficomin merikartta**.

{{< shot src="suomenlinna-maps.webp" alt="Helsingin edusta samasta suunnasta ensin Polkukartalla syvyyksineen ja sitten Traficomin merikartalla." >}}

## Sääkartta, auringon sijainti ja valosaaste {#kartta-jota-voi-jäädä-katselemaan}

[Sääkartta](/fi/oppaat/saakartta/) näyttää sateen, tuulen ja pilvien liikkeet maailmanlaajuisesti seuraavien {timeline_h} tunnin ajalta. Kun siirrät aikaa, myös maaston, puiden ja rakennusten varjot siirtyvät. Voit tarkistaa esimerkiksi, mihin aikaan retkipaikka jää viereisen mäen varjoon.

Merellä sama kartta näyttää myös aaltojen korkeuden, merivirrat ja veden lämpötilan.

{{< shot src="weather-globe.webp" alt="Maapallo, jolla vaihtuvat vuorotellen sade, tuuli ja lämpötila Euroopan ja Atlantin yllä." >}}

Valitse tasoista **Pimeä taivas** ja paina karttaa pitkään. Polku arvioi satelliittikuvista mitatun valosaasteen perusteella, kuinka monta tähteä paikasta voisi nähdä kirkkaana ja kuuttomana yönä. Helsingin keskustassa arvio on noin {stars_helsinki} ja Itä-Lapissa lähes {stars_lapland}. Kun lisäät pilviennusteen, näet, missä on valitsemaasi aikaan sekä pimeää että selkeää.

## Reitin 3D-ylilento ja korkeuserot {#lennä-reitti-ennen-kuin-lähdet}

Valitse suunnitellulta reitiltä **Lennä**. Näet reitin kolmiulotteisella ilmakuvalla, ja voit värittää viivan esimerkiksi jyrkkyyden tai polun teknisen vaikeuden mukaan. Kartalla näkyvät myös läheisten huippujen, kylien ja järvien nimet.

Voit siirtyä korkeusprofiilista suoraan haluamaasi nousuun tai pysäyttää lennon missä tahansa kohdassa. Näet samalla, mihin aikaan olet perillä kyseisessä paikassa ja millaista säätä sinne ennustetaan. [Katso Saanan reittiä ilmasta.](/fi/#fly-h)

## Monilajireitit, päivämatkat ja yöpymiset {#pyörällä-rantaan-ja-meloen-saareen}

Voit yhdistää pyöräilyn, melonnan ja juoksun samaan reittiin. Polku laskee jokaiselle osuudelle matka-ajan kyseisen lajin vauhdilla ja varaa aikaa myös vaihtoihin. Jos olet jättänyt pyörän tai kajakin matkan varrelle, Polku huomauttaa, jos et ole palaamassa hakemaan sitä.

Kun maalla kulkevan reitin päivämatka ylittää kaksitoista tuntia, Polku ehdottaa yöpymisiä. Voit jakaa retken enintään noin kahdeksan tunnin päiviin, joiden väliin Polku etsii sopivalta etäisyydeltä laavun, tuvan tai leirintäalueen. Näet jokaisen päivän matkan, nousumetrit ja sääennusteen erikseen. [Avaa esimerkkireitti Sveitsin Alpeilla.](/fi/#trip-h)

{{< shot src="multisport.webp" phone=true alt="Pyöräily, melonta ja juoksu yhtenä reittinä puhelimessa. Listassa näkyy vaihto pyörästä kajakkiin." >}}

## Suomen ja Norjan junat kartalla sekä paluuyhteydet {#miten-sieltä-pääsee-takaisin}

Napauta reitin varrella olevaa rautatieasemaa Suomessa tai Norjassa. Polku arvioi, mihin aikaan saavut asemalle, ja etsii sen jälkeen lähtevän ensimmäisen suoran junan takaisin lähtöpaikkasi lähelle. Voit seurata junia ja myöhästymisiä kartalla. Suomessa junien sijainnit näkyvät {trains_delay_s} sekunnin viiveellä, jotta liike voidaan piirtää mitattujen sijaintien välille.

Suomessa näet myös bussien ja raitiovaunujen aikataulut ilman verkkoyhteyttä. Koko maan aikataulut vievät noin {bus_timetables_mb} megatavua ja tallentuvat offline-kartan mukana. Pysäkkikohtaiset lähtöajat perustuvat aikatauluun. Junien tiedot edellyttävät verkkoyhteyttä.

## Reitin varoitukset, suljetut alueet ja käännösohjeet {#mitä-matkalla-voi-tulla-vastaan}

Polku tunnistaa yli {alert_kinds} erilaista reittiin liittyvää huomautusta ja varoitusta. Se vertaa varoitusalueita ja voimassaoloaikoja reittiisi, lajiisi ja arvioituihin saapumisaikoihisi. Näet kartalla esimerkiksi suljetut tiet, pesimäajan liikkumisrajoitukset ja ukkosvaroitukset. Talvella Polku tarkistaa myös, kulkeeko reitti lumivyörytiedotteessa mainitulla rinteellä tai sen alapuolella. Jos jotakin lähdettä ei tavoiteta, näet, mikä jäi tarkistamatta.

Valitse **Matkaan**, niin näet seuraavan käännöksen ja todellisen etenemisvauhtisi mukaan päivittyvän saapumisajan. Pidä puhelimen näyttö päällä, jotta selain saa sijaintisi. **Missä olet · 112** näyttää koordinaattisi myös ilman verkkoyhteyttä ja lähimmän Polun tiedossa olevan tien, jolle pääsee autolla.

{{< shot src="alerts.webp" alt="Maastopyöräreitti Polun kartalla. Vieressä on lista reitin huomioista, jotka on merkitty myös reitille." >}}

## Reitityksen nopeus puhelimella ja offline-reititys {#reitti-joka-pysyy-sormen-perässä}

Kun vedät reittiviivaa kartalla, Polku laskee uutta reittiä jo vedon aikana. Samsung Galaxy S26 Ultralla maastopyöräreitin päivitys kesti Jyväskylässä tyypillisesti {phone_drag_jkl_lo}–{phone_drag_jkl_hi} millisekuntia ja Helsingissä {phone_drag_hki} millisekuntia, kun alueen reititysaineisto oli valmiina. Samalla puhelimella Polun maareitityksen pohjana oleva BRouter käytti vastaavasti {phone_brouter_jkl_lo}–{phone_brouter_jkl_hi} ja {phone_brouter_hki_lo}–{phone_brouter_hki_hi} millisekuntia.

Sama nopeus auttaa reittigeneraattoria vertailemaan satoja tai tuhansia vaihtoehtoja puhelimellasi. Kun lataat kartan ja reititysaineiston etukäteen, voit suunnitella uuden reitin myös ilman nettiä. [Katso reitityksen nopeusvertailu.](/fi/reititys/)

## Maastokartan ja reitin tulostus PDF-tiedostoksi

Valitse kartalta alue, pohjakartta ja karttatasot. Voit [tulostaa kartan](/fi/oppaat/kartan-tulostus/) yhdelle arkille tai jakaa saman alueen neljälle tai yhdeksälle arkille. Jos tulostat reitin, Polku jakaa sen karttalehdille valitsemasi mittakaavan mukaan. Saat mukaan omat muistiinpanot, käännösohjeet ja korkeusprofiilin.

## Reitin lyhentäminen paluuajan mukaan

Paina reitin saapumisaikaa ja siirrä paluuaikaa aikaisemmaksi. **Sovita aikaan** näyttää, mistä kannattaa oikaista ja mitkä reittipisteet jäävät väliin. Voit [lyhentää reittiä myös kesken lenkin](/fi/oppaat/reitin-suunnittelu/). Toiminto on käytössä päiväretkillä.
