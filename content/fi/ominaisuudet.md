---
title: "Polun ominaisuudet | Maastokartat, reittisuunnittelu, sää ja offline-käyttö"
description: "Tutustu Polun kaikkiin ominaisuuksiin: maasto- ja merikartat, monilajireitit, lenkkigeneraattori, Strava- ja Garmin-historia, reittikohtainen sää, offline-reititys ja paljon muuta."
translationKey: "features"
layout: "features"
kind: "Ominaisuudet"
h1: "Mitä Polku osaa"
lede: "Mitä kaikkea voisi tehdä, kun yhdistää samassa palvelussa kartta-aineistot, erittäin nopean reitityksen, sääennusteet, vesistöt ja oman liikuntahistorian? Polku on maksuton maailmanlaajuinen ulkoilukartta ja reittisuunnittelija, jossa näitä asioita käytetään yhdessä."
hero:
  shot: "weather.webp"
  alt: "Gravel-reitti Savonlinnasta Punkaharjulle Polun kartalla. Sääkortissa päivän sää näkyy yhtenä kuvana reitin mäkien päällä: pilvet, tuuli ja sadekuuro silloin, kun olet niiden kohdalla."
topicsLabel: "Aiheet"
topics: [weather, planning, following, maps, alerts, water, suggestions, transport, offline, places, winter, files, light]
end: "Suunnittele ensimmäinen reittisi"
---

Polun mielenkiintoisimmat ominaisuudet syntyvät usein siitä, että aivan erilaista tietoa käytetään yhdessä. Liikuntahistoriastasi voi tehdä uusia reittiehdotuksia. Ennustetun tuulen vaikutus vauhtiisi muuttaa saapumisaikaa ja sitä kautta myös loppumatkan sääennustetta. Vesireitillä aallokkoa laskettaessa huomioidaan saarten suoja. Moni ominaisuus tulee aika eri tavalla ymmärrettäväksi, kun sitä pääsee kokeilemaan itse.

Alla on ensin esimerkkejä siitä, miten Polun ominaisuudet toimivat yhdessä. Jos etsit jotakin tiettyä, voit siirtyä suoraan kohtaan [kaikki ominaisuudet aiheittain](#kaikki-ominaisuudet-aiheittain). Polku kehittyy vauhdilla, joten tämä 2026-12-27 päivitetty sivu ei välttämättä sisällä aivan uusimpia ominaisuuksia. Ne löytyvät [muutoslokista (englanniksi)](/en/changelog/). Polun taustasta ja siitä, miksi se on maksuton, voit lukea [Tietoa Polusta](/fi/tietoa/) -sivulta.

## Kolme hyvää lenkkiä mistä tahansa

Polun lenkkigeneraattorissa on aika paljon muutakin kuin reitin etsiminen takaisin lähtöpaikkaan. Maalla Polku laskee omalla laitteellasi satoja tai tuhansia eri reittivaihtoehtoja, pisteyttää ne toiveidesi perusteella ja valitsee kolme parasta, keskenään riittävän erilaista reittiä. Pisteytyksessä huomioidaan esimerkiksi haluttu pituus tai kesto, suunta, toistuvat reittiosuudet, varoitukset, kantotaipaleet sekä kullekin lajille sopiva maasto. Maastopyöräilyssä ja polkujuoksussa suositaan polkuja, vaelluksessa myös metsäautoteitä ja gravelilla päällystämättömiä teitä. Maantiepyörällä taas suositaan päällystettyä tietä. Pyörällä voit pyytää lenkin, joka alkaa vastatuuleen, ja lenkin voi myös ohjata jonkin kiinnostavan paikan kautta. Jos sopivia vaihtoehtoja löytyy, Polku välttää umpikujia, pyrkii pysymään tavoitepituudessa ja rajoittaa saman reittiosuuden kulkemisen enintään neljännekseen reitistä. Reitit perustuvat OpenStreetMapin tie- ja polkuverkostoon.

Ehdotuksista näet, missä on eniten metsää, mikä on tasaisin ja missä kuljetaan eniten rantaa pitkin. Kun painat **Vertaa**, niiden profiilit ovat rinnakkain samassa mittakaavassa. Jos jokin niistä on melkein hyvä, tartu kartalla sen kirjaimeen ja vedä reitti kulkemaan sieltä, mistä haluat. Matka, aika ja nousumetrit lasketaan saman tien uudestaan, ja jos muutos ei ollutkaan hyvä, sen voi perua.

{{< shot src="roundtrip.webp" alt="Kolme ehdotettua maastopyörälenkkiä Polun kartalla. Vieressä olevassa listassa on jokaisen pituus, aika, nousumetrit ja pieni profiili." >}}

## Entä jos lähtisinkin vasta kahdelta? {#sää-siellä-missä-silloin-olet}

Pyörälenkin alkaessa aurinko voi paistaa, vaikka muutaman tunnin päästä olisit jo aivan toisella paikkakunnalla kulkemassa kohti sadekuuroa. Sääennusteesta on oikeasti hyötyä vasta, kun se yhdistetään reitin aikatauluun. Siksi Polku laskee ensin, milloin olet missäkin kohdassa reittiä, ja katsoo sitten sen paikan ja kellonajan ennusteen. Samalla se laskee, paljonko tuuli hidastaa tai auttaa. Vastatuulessa olet perillä myöhemmin, ja silloin sääkin on ehtinyt muuttua, joten Polku katsoo ennusteen vielä uudestaan uusilla ajoilla.

Kun reitti on valmis, paina sen kortista **Lähtö nyt**, niin koko päivän sää aukeaa reittisi korkeusprofiilin ylle. Lähtöaikaa siirretään vetämällä päivää sormella sivusuunnassa. Mäet pysyvät paikallaan, mutta sade, pilvet, tuuli ja pimeä liikkuvat niiden yllä, ja saapumisaika muuttuu samalla. Reitin voi myös kääntää toisin päin ja katsoa, montako kilometriä vastatuulta jää silloin pois. Päivän paras lähtöaika on merkitty valmiiksi, eikä parhaaksi valita aikaa, jolla osuisit matkalla ennustettuun ukkoseen tai vakavan säävaroituksen alueelle. Ennuste ulottuu {forecast_days} päivän päähän, mutta kolmen päivän jälkeen se on jo aika epävarma.

{{< shot src="weather.webp" alt="Gravel-reitti Savonlinnasta Punkaharjulle Polun kartalla. Sääkortissa päivän sää näkyy yhtenä kuvana reitin mäkien päällä: pilvet, tuuli ja sadekuuro silloin, kun olet niiden kohdalla." >}}

## Polut, joilla en ole vielä käynyt

Mitä jos kaikki vuosien varrella Stravaan tai Garminiin tallentuneet lenkit auttaisivatkin löytämään seuraavan lenkin? Tutuilla seuduilla tulee helposti kierrettyä samoja reittejä, vaikka lähellä olisi paljon polkuja, joille ei ole koskaan tullut poikettua. Polkuun voi lisätä koko liikuntahistoriansa yhtenä zip-tiedostona, jonka saa pyydettyä Stravasta tai Garminilta. Sen jälkeen kartalla hehkuvat ne tiet ja polut, joilla olet käynyt, ja mitä useammin olet kulkenut jostakin, sitä kirkkaampi se on.

Samaa historiaa voi käyttää myös uuden lenkin suunnittelussa. Voit valita **Minulle uutta** ja pyytää vaikka 30 kilometrin lenkkiä sieltä, mistä yleensä lähdet. Polku suosii reittiä laskiessaan teitä ja polkuja, joilla et ole vielä käynyt. Voit itse valita, kuinka paljon se saa sen takia kiertää, ja jokaisesta ehdotuksesta näet, kuinka suuri osa siitä on sinulle uutta.

Polku tunnistaa tutut nousut myös reitiltä, jota et ole koskaan ennen kulkenut. Jos olet noussut saman mäen samalla lajilla vaikka kuusi kertaa, profiilista näkee parhaan aikasi ja sen, kauanko siihen yleensä menee. Kun avaat reitin, jonka olet joskus jo kulkenut, voit ottaa oman vauhtisi käyttöön, ja sen jälkeen Polku laskee sillä kaikkien saman lajin reittien ajat. Liikuntahistoriasi pysyy omalla laitteellasi, ja kaikki tämä lasketaan siellä. Toistaiseksi ominaisuutta on testattu vain itse tehdyillä testitiedostoilla, joista suurimmassa oli {history_test} suoritusta, joten oikean Strava-tiedoston kanssa voi vielä tulla vastaan jotain yllättävää.

## Millaiset aallot selällä on, kun olen siellä?

Järviä ja saaristoa varten Polkuun on kehitetty oma aallokkomalli, sillä tavallisesta tuuliennusteesta tai avomeren aallokkoennusteesta ei vielä näe, kuinka voimakasta aallokko on omalla reitillä. Saaren suojassa samalla tuulella voi olla aivan erilaiset olosuhteet kuin selällä. Polku mittaa kartasta sadan metrin välein koko vesireitin matkalta, kuinka pitkälle avovesi jatkuu eri suuntiin, enintään {waves_open_water_km} kilometrin päähän. Se tietää myös, mistä päin tuulee, kun tulet kuhunkin kohtaan, ja voi siitä arvioida, millaisia aallot siellä ovat. Itämerellä ja suuressa osassa Euroopan muita meriä Polku saa avoveden aallot varsinaisesta meriennusteesta, joka ulottuu noin kolmen päivän päähän ja jossa on mukana myös maininki. Järvillä ja saarten suojassa aallokko on Polun oma arvio. Sama ylitys voi olla merikajakilla ihan mukava mutta SUP-laudalla liikaa, joten varoituksen raja riippuu siitä, millä olet liikkeellä.

Reitti kiertää kartoitettuja kiviä ja matalikoita, ja Suomessa se väistää myös kiviä, jotka jäävät juuri pinnan alle, jos kiertotie on lyhyt. Padon kohdalla reitti nousee maihin, ja kajakin kantamiselle haetaan järkevä reitti, joka kiertää talot ja kulkee polkuja ja pikkuteitä pitkin, jos niitä on lähellä. Polku ei ota huomioon virtauksia eikä vuorovettä. Kaikkia kiviä ei löydy mistään kartasta, joten vesillä kannattaa edelleen luottaa viralliseen merikarttaan ja omiin silmiin.

{{< shot src="water.webp" alt="Melontareitti Polun kartalla Kaivopuistosta Suomenlinnaan, suoraan saarten välisen väylän yli." >}}

## Kaksi tuntia aikaa eikä mitään suunnitelmaa

Aina ei tarvitse olla edes määränpäätä mielessä. Jos aikaa on pari tuntia, olisi aika hyödyllistä nähdä kartalta, mihin asti ehtisi. **Kuinka pitkälle pääsen?** näyttää kartalla valaistuina kaikki ne tiet ja polut, joilla ehdit käydä valitsemassasi ajassa ja palata vielä takaisin. Kun annat itsellesi enemmän aikaa, valo leviää polkuja pitkin kauemmas. Polku laskee mukaan jokaisen mäen ja pinnan sekä oman vauhtisi, joten suon toisella puolella oleva laavu voi jäädä pimeään, vaikka se olisi linnuntietä aivan lähellä. Kun napautat valaistua polkua, Polku tekee sinne reitin.

## Pääseekö tuon mäen ylös polkemalla?

OpenStreetMapiin on monesti merkitty, miten vaikea polku on ajaa. Tieto siitä, miten raskasta sitä on polkea ylös, puuttuu paljon useammin, joten Polku laskee sen itse maaston korkeuksista. Korkeus luetaan polun varrelta muutaman metrin välein, jyrkkyys arvioidaan noin 25 metrin pätkissä, ja mukaan otetaan myös irtonainen pinta ja polun tekninen vaikeus. Näin polut saadaan väritettyä nousun vaikeuden mukaan sielläkin, missä kukaan ei ole niitä luokitellut. Värit saa näkyviin tasoista, kun polkujen väreistä valitsee **Nousun**. Kyse on arviosta, eikä Polku tiedä, kuinka liukkaita juuret tänään ovat.

Suomessa kartalla on lisäksi polkuja, jotka löytyvät Maanmittauslaitoksen aineistosta mutta puuttuvat OpenStreetMapista. Laitteesi vertaa kahta karttaa keskenään ja piirtää puuttuvat polut ohuella katkoviivalla, kun katsot karttaa läheltä. Reitti ei kulje niitä pitkin itsestään, mutta voit piirtää sen niille vapaalla kädellä. Osa näistä poluista on voinut jo kasvaa umpeen, ja osa odottaa vain sitä, että joku käy katsomassa ja lisää ne karttaan.

{{< shot src="uphill.webp" alt="Metsäisen mäen polut 3D:nä Polun kartalla, värit kertovat ylämäen vaikeuden pyörällä." >}}

## Kartta, jota voi jäädä katselemaan

Polun karttaa saattaa hyvinkin jäädä tutkimaan, vaikkei olisi suunnittelemassa mitään retkeä. Kun avaat **Sään**, valitset sateen ja siirrät aikaa eteenpäin, sadekuurot kulkevat kartan yli. Jos valitset sateen sijaan pilvet, näet suunnilleen, missä päin aurinko paistaa ja milloin. Kartalla ennustetta voi katsoa {timeline_h} tuntia eteenpäin, ja tarkin se on Suomessa, Skandinaviassa ja Baltiassa. Meri ja järvet aaltoilevat ennusteen mukaan, saarten suojassa vesi on tyynempää, ja joet virtaavat samaan suuntaan kuin oikeastikin. Kartalle saa myös mäkien, puiden ja talojen varjot, jotka liikkuvat saman ajan mukana, joten jo kotona näkee, osuuko huomisen ilta-aurinko laavulle.

Samalta kartalta voi katsoa, missä yöllä näkyy tähtiä, kun laittaa tasoista päälle **Pimeän taivaan**. Se on laskettu satelliittikuvista, joissa kaupunkien valot erottuvat. Kun pidät sormea hetken jossakin kohdassa karttaa, saat arvion siitä, montako tähteä sieltä näkyy kirkkaana ja kuuttomana yönä. Helsingin keskustassa niitä on noin {stars_helsinki}, Itä-Lapin erämaassa noin {stars_lapland}. Jos laitat päälle myös pilvet, tähdet jäävät kartalle vain sinne, missä on valitsemallasi hetkellä selkeää. Revontulia Polku ei osaa ennustaa, mutta ainakin tiedät, missä niitä kannattaisi odottaa.

## Lennä reitti ennen kuin lähdet

Korkeusprofiilista näkee, että mäki on jyrkkä, mutta on vähän eri asia nähdä se edessään. Kun reitti on valmis, paina **Lennä**. Kamera laskeutuu lähtöpaikalle ja kulkee koko matkan ilmakuvan yllä, ja mäet nousevat ympärilläsi. Reitti kohoaa maasta läpikuultavana seinänä, jonka väri voi kertoa jyrkkyyden tai polun vaikeuden, ja lähimpien huippujen, kylien ja järvien nimet näkyvät maisemassa. Nousuissa lento hidastuu. 25 kilometrin reitin lentää noin puolessa minuutissa, ja profiilista vetämällä pääsee mihin tahansa kohtaan katsomaan, mihin aikaan olisit siellä ja paistaako silloin aurinko vai sataako. Lentoa on ihan vain hauska katsella, mutta samalla saa aika hyvän käsityksen siitä, millainen päivä on edessä.

## Pyörällä rantaan ja meloen saareen

Kesällä voi hyvin tulla mieleen pyöräillä rantaan, meloa saareen ja käydä siellä vielä juoksemassa. Polussa koko päivän voi suunnitella yhtenä reittinä. Joka osuudella on oma vauhtinsa, ja vesillä reitti etsitään aivan eri tavalla kuin maalla. Myös lajin vaihtoon on varattu aikaa. Polku pitää mielessä senkin, mihin pyörä tai kajakki jäi, ja huomauttaa, jos reitti ei enää palaa hakemaan sitä.

Jos maalla kulkevaan retkeen tulee yli kahdentoista tunnin päivä, Polku ehdottaa yöpymisiä. Kun hyväksyt ehdotuksen, retki jaetaan enintään noin kahdeksan tunnin päiviin, ja yöpaikaksi tulee reitin varrelta laavu, tupa tai leirintäalue, jos sellainen on sopivalla kohdalla. Sitä, onko siellä tilaa, Polku ei tietenkään tiedä. Jokaiselle päivälle näytetään erikseen matkan pituus, nousumetrit ja sää.

{{< shot src="multisport.webp" phone=true alt="Pyöräily, melonta ja juoksu yhtenä reittinä puhelimessa. Listassa näkyy vaihto pyörästä kajakkiin." >}}

## Miten sieltä pääsee takaisin?

Vaellus on usein mukavampi, jos sen ei tarvitse päättyä samaan paikkaan, josta se alkoi. Jos reitti kulkee rautatieaseman läheltä Suomessa tai Norjassa, napauta asemaa kartalla. Polku kertoo, milloin olet siellä ja mikä suora juna vie takaisin lähtöpaikan lähelle, jos sellainen kulkee. Samalla näet junien liikkuvan kartalla. Suomessa ne piirretään {trains_delay_s} sekuntia jäljessä, jolloin seuraava mitattu paikka on yleensä jo tiedossa eikä Polun tarvitse arvailla, missä juna on.

Suomessa myös bussi- tai raitiovaunupysäkkiä napauttamalla näet seuraavat lähdöt. Yksi varsin mielenkiintoinen yksityiskohta on se, miten pieneen tilaan koko Suomen aikataulut lopulta mahtuvat. Jos lasketaan kaikkien vuorojen kaikki pysähdykset jokaiselta päivältä, jolle aikataulu on olemassa, lähtöjä on 2026-12-26 haetussa aineistossa {bus_departures_millions} miljoonaa ja pysäkkejä noin {bus_stops}. Koko maan bussien ja raitiovaunujen aikataulut vievät silti vain {bus_timetables_mb} megatavua, joten ne tulevat mukaan, kun tallennat Suomesta offline-kartan. Bussin myöhästymisestä Polku ei tiedä, ja junien aikatauluihin tarvitaan verkko.

## Mitä matkalla voi tulla vastaan?

Polku tunnistaa yli {alert_kinds} erilaista huomautusta ja varoitusta, jotka voivat vaikuttaa retkeesi. Kun reitti on valmis, Polku etsii matkan varrelta ne, jotka koskevat sinun lajiasi, paikkaa ja kellonaikaa. Osa on sellaisia, jotka tulisivat mieleen itsellekin, kuten ukkonen, pimeä tai jyrkkä mäki. Osaa ei välttämättä tulisi ajatelleeksi, esimerkiksi ampumarataa polun vieressä, karttaan merkittyä kaatunutta puuta tai ruotsalaista saarta, joka on juuri silloin suljettu lintujen pesinnän takia. Talvella Polku katsoo lumivyörytiedotteesta, kulkeeko vaelluksesi sellaisella rinteellä, josta tiedote varoittaa, tai sen alapuolella. Jos jokin tietolähde ei vastaa, Polku kertoo senkin, jottei tyhjästä listasta voisi päätellä kaiken olevan kunnossa, kun osa on jäänyt tarkistamatta.

Kun lähdet, paina puhelimessa **Matkaan**. Näet seuraavan käännöksen, ja kun olet kulkenut jonkin aikaa, saapumisaika lasketaan todellisen vauhtisi mukaan. Polku pitää näytön päällä, jos selain sallii sen, koska selain ei saa sijaintiasi, kun puhelin on lukossa. Pitkälle retkelle kannattaa siis ottaa varavirtalähde. Jos jotain sattuu, **Missä olet · 112** näyttää koordinaattisi muodossa, jonka voi lukea puhelimessa hätäkeskukselle, sekä lähimmän tien, jolle pääsee autolla. Koordinaatit saat ilman nettiyhteyttäkin. Tie on silloin lähin niistä, jotka Polku tietää, joten alue kannattaa tallentaa puhelimeen etukäteen.

{{< shot src="alerts.webp" alt="Maastopyöräreitti Polun kartalla. Vieressä on lista reitin huomioista, jotka on merkitty myös reitille." >}}

## Reitti, joka pysyy sormen perässä

Kun vedät reittiä kartalla, se piirtyy uudestaan sitä mukaa kuin sormesi liikkuu. Nopeutta mitattiin joulukuussa Samsung Galaxy S26 Ultralla. Kun puhelin oli ensin valmistellut alueen tiet ja polut laskentaa varten, uusi viiva ilmestyi maastopyöräreitillä tyypillisesti {phone_drag_jkl_lo}–{phone_drag_jkl_hi} millisekunnissa Jyväskylässä ja {phone_drag_hki} millisekunnissa Helsingissä. Polun reititys maalla on rakennettu avoimen lähdekoodin BRouterin pohjalle, ja BRouterilta samaan meni samassa puhelimessa Jyväskylässä {phone_brouter_jkl_lo}–{phone_brouter_jkl_hi} ja Helsingissä {phone_brouter_hki_lo}–{phone_brouter_hki_hi} millisekuntia.

Nopeudesta on hyötyä muuhunkin kuin reitin vetämiseen. Kun yhden reitin laskeminen vie vain hetken, niitä voi laskea satoja tai tuhansia, ja siihen moni tämän sivun asioista perustuu. Koska laskenta onnistuu myös omalla laitteella, uuden reitin saa metsässäkin, jossa ei ole kenttää, kunhan alue on tallennettu etukäteen. [Reitityksestä kertovalla sivulla](/fi/reititys/) voit katsoa tallennetusta mittauksesta, miten Polun reititys ja BRouter pysyvät mukana, kun samaa reittiä vedetään, ja avata sitten reitin Polkuun ja vetää sitä itse.

## Kaikki ominaisuudet aiheittain
