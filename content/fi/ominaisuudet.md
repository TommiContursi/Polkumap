---
title: "Polun ominaisuudet | Maastokartat, reittisuunnittelu, sää ja offline-käyttö"
description: "Mitä kaikkea Polku osaa: polkukartat ja viralliset kartat, reitit maalla ja vesillä, retken sää, reitin huomiot, offline-kartat sekä GPX- ja FIT-tiedostot."
translationKey: "features"
layout: "features"
kind: "Ominaisuudet"
h1: "Mitä Polku osaa"
lede: "Polku on maksuton ulkoilukartta ja reittisuunnittelija, joka yrittää kertoa jo ennen lähtöä sen, mikä muuten selviäisi vasta matkalla, kuten missä on vastatuulta, missä kohdassa tulee pimeä ja missä joutuu ehkä taluttamaan. Se toimii puhelimen ja tietokoneen selaimessa ilman käyttäjätiliä, ja kartat voi tallentaa mukaan myös sinne, missä ei ole kenttää."
hero:
  shot: "weather.webp"
  alt: "Gravel-lenkki Polun kartalla. Sääkortti kertoo tunti tunnilta sateen, tuulen ja lämpötilan siellä, missä silloin olet."
topicsLabel: "Aiheet"
topics: [weather, planning, following, maps, alerts, water, suggestions, transport, offline, places, winter, files, light]
end: "Suunnittele ensimmäinen reittisi"
---

Reitin saa nykyään piirrettyä kartalle aika monessa palvelussa, ja OpenStreetMapin polut löytyvät niistä melkein kaikista. Minua kiinnostaa enemmän se, mitä kaikkea reitistä voi saada selville etukäteen, kun samaan laskentaan otetaan mukaan sää, maaston muodot, vesistöt, aikataulut ja vaikka ne polut, joilla olet jo käynyt. Suuri osa Polun ominaisuuksista on syntynyt juuri tällaisista yhdistelmistä.

Kerron ensin niistä asioista, joiden takia Polkua kannattaa mielestäni kokeilla. Niiden jälkeen löydät [kaikki ominaisuudet aiheittain](#kaikki-ominaisuudet-aiheittain). Kuka Polkua tekee ja miksi se on maksuton, siitä kerron sivulla [Tietoa Polusta](/fi/tietoa/). Tämä sivu on päivitetty 2026-12-27, ja uudemmat muutokset löydät [muutoslokista (englanniksi)](/en/changelog/).

## Entä jos lähtisinkin vasta kahdelta?

Sääennuste kertoo yleensä yhden paikan sään. Pyöräillessä se ei oikein riitä, koska kolmen tunnin päästä voin olla jo viidenkymmenen kilometrin päässä ja matkalla aivan toiseen suuntaan. Siksi Polku laskee ensin, milloin olet missäkin kohdassa reittiä, ja katsoo ennusteen juuri siihen paikkaan ja kellonaikaan. Samalla se laskee, paljonko tuuli hidastaa tai auttaa. Vastatuulessa olet perillä myöhemmin, ja silloin sääkin on ehtinyt muuttua, joten Polku katsoo ennusteen vielä uudestaan uusilla ajoilla.

Kun reitti on valmis ja painat sen kortista **Lähtö**, koko päivä aukeaa reittisi päälle. Maasto pysyy paikallaan, ja kun vedät päivää sormella sivuun, sade, pilvet, tuuli ja pimeä liikkuvat sen yllä ja saapumisaika muuttuu samalla. Reitin voi myös kääntää toisin päin ja katsoa, montako kilometriä vastatuulta jää silloin pois. Päivän paras lähtöaika on merkitty valmiiksi, eikä Polku valitse siksi koskaan tuntia, jolloin matkalle osuisi ukkonen tai vakava säävaroitus. Ennuste ulottuu {forecast_days} päivän päähän, mutta kolmen päivän jälkeen se on jo aika epävarma.

{{< shot src="weather.webp" alt="Gravel-lenkki Polun kartalla. Sääkortti kertoo tunti tunnilta sateen, tuulen ja lämpötilan siellä, missä silloin olet." >}}

## Polut, joilla en ole vielä käynyt

Tutuilla seuduilla tulee helposti kierrettyä samoja lenkkejä, vaikka lähellä olisi paljon polkuja, joille ei ole koskaan tullut poikettua. Polkuun voi lisätä koko liikuntahistoriansa yhtenä zip-tiedostona, jonka saa pyydettyä Stravasta tai Garminilta. Sen jälkeen kartalla hehkuvat ne tiet ja polut, joilla olet käynyt, ja mitä useammin olet kulkenut jostakin, sitä kirkkaampi se on.

Vielä kiinnostavampaa on, että historia vaikuttaa myös reititykseen. Voit valita **Minulle uutta** ja pyytää vaikka 30 kilometrin lenkkiä sieltä, mistä yleensä lähdet. Silloin jokainen jo kulkemasi metri on reitittimelle vähän huonompi vaihtoehto kuin uusi, joten se etsii tietä ennemmin sieltä, missä et ole vielä käynyt. Jokaisesta ehdotuksesta näet, kuinka suuri osa siitä on sinulle uutta.

Polku tunnistaa tutut nousut myös reitiltä, jota et ole koskaan ennen kulkenut. Jos olet noussut saman mäen samalla lajilla vaikka kuusi kertaa, profiilista näkee parhaan aikasi ja sen, kauanko siihen yleensä menee. Myös koko reitin ajan voi laskea omien retkiesi vauhdilla. Historiasi pysyy omalla laitteellasi, ja siellä tämä kaikki myös lasketaan. Toistaiseksi ominaisuutta on testattu keksityillä historioilla, joista suurimmassa oli {history_test} aktiviteettia, joten oikean Strava-tiedoston kanssa voi vielä tulla vastaan jotain yllättävää.

## Millaiset aallot selällä on, kun olen siellä?

Melojalle pelkkä tuuliennuste kertoo vasta osan. Kahdeksan metriä sekunnissa on saaren suojassa aivan eri asia kuin selällä, jonne tuuli on päässyt puhaltamaan kymmenen kilometriä avovettä pitkin. Polku mittaa kartalta vesireitin varrelta sadan metrin välein, kuinka pitkälle avovesi jatkuu eri suuntiin, enimmillään {waves_open_water_km} kilometriin asti. Kun se tietää myös, milloin olet missäkin kohdassa ja mistä silloin tuulee, se voi arvioida, millaiset aallot sinua siellä odottavat. Itämerellä ja muualla Euroopan avomerellä käytössä on varsinainen meriennuste, jossa on mukana myös maininki. Sama ylitys voi olla merikajakilla ihan mukava mutta SUP-laudalla liikaa, joten varoituksen raja riippuu siitä, millä olet liikkeellä.

Reitti kiertää kartoitettuja kiviä ja matalikoita, ja Suomessa se väistää myös kiviä, jotka jäävät juuri pinnan alle, jos kiertotie on lyhyt. Padon kohdalla se nousee maihin ja etsii kantamiselle suunnilleen sellaisen reitin, jonka ihminenkin valitsisi, eli polkuja ja pikkuteitä pitkin ja talot kiertäen. Järvillä aallokko on Polun oma arvio, eikä reitti ota huomioon virtauksia tai vuorovettä. Kaikkia kiviä ei löydy mistään kartasta, joten vesillä kannattaa edelleen luottaa viralliseen merikarttaan ja omiin silmiin.

{{< shot src="water.webp" alt="Melontareitti Polun kartalla Kaivopuistosta Suomenlinnaan, suoraan saarten välisen väylän yli." >}}

## Kaksi tuntia aikaa eikä mitään suunnitelmaa

Aina ei ole mielessä mitään tiettyä paikkaa, mutta kaksi tuntia aikaa kuitenkin olisi. **Kuinka pitkälle pääsen?** valaisee kartalta kaikki ne tiet ja polut, joille siinä ajassa ehtii niin, että pääsee vielä takaisinkin. Kun annat itsellesi enemmän aikaa, valo leviää polkuja pitkin kauemmas. Polku laskee mukaan jokaisen mäen ja pinnan sekä oman vauhtisi, joten suon toisella puolella oleva laavu voi jäädä pimeään, vaikka se olisi linnuntietä aivan lähellä. Kun napautat valaistua polkua, sinulla on reitti sinne.

Voit myös pyytää Polulta valmiita ehdotuksia. Se kokeilee laitteellasi tuhansia lenkkejä ja näyttää niistä kolme parasta, jotka eroavat toisistaan. Näet, missä niistä on eniten metsää, mikä on tasaisin ja missä kuljetaan eniten rantaa pitkin, ja niiden profiileja voi verrata samassa mittakaavassa. Jos ehdotus on melkein hyvä, tartu sen kirjaimeen kartalla ja vedä reitti siitä kohdasta, josta haluat kulkea. Polkua, jota kukaan ei ole vielä lisännyt OpenStreetMapiin, Polku ei osaa ehdottaa.

{{< shot src="roundtrip.webp" alt="Kolme maastopyörälenkkiä vertailussa Polun kartalla." >}}

## Pääseekö tuon mäen ylös polkemalla?

OpenStreetMapiin on monesti merkitty, miten vaikea polku on ajaa. Paljon harvemmin kukaan on merkinnyt, miten raskasta sitä on nousta. Polku laskee sen itse maaston korkeuksista. Se lukee polun varrelta korkeuden muutaman metrin välein, arvioi jyrkkyyden noin 25 metrin pätkissä ja ottaa huomioon myös irtonaisen pinnan ja polun teknisen vaikeuden. Näin polut saadaan väritettyä nousun vaikeuden mukaan sielläkin, missä kukaan ei ole niitä luokitellut. Arvio se silti on, eikä se tiedä, kuinka liukkaita juuret ovat juuri tänään.

Suomessa kartalla on lisäksi polkuja, jotka löytyvät Maanmittauslaitoksen aineistosta mutta puuttuvat OpenStreetMapista. Laitteesi vertaa kahta karttaa keskenään ja piirtää puuttuvat polut ohuella katkoviivalla. Osa niistä on voinut jo kasvaa umpeen, ja osa odottaa vain sitä, että joku käy katsomassa ja lisää ne karttaan.

{{< shot src="uphill.webp" alt="Metsäisen mäen polut 3D:nä Polun kartalla, värit kertovat ylämäen vaikeuden pyörällä." >}}

## Kartta, jota voi jäädä katselemaan

Haluan, että karttaa on mielenkiintoista tutkia silloinkin, kun ei ole lähdössä minnekään. Kun säätä vetää ajassa eteenpäin, sadekuurot kulkevat kartan yli ja pilvien raoista näkee, missä päin aurinko paistaa. Meri ja järvet aaltoilevat ennusteen mukaan, saarten suojassa vesi on tyynempää, ja joet virtaavat siihen suuntaan kuin oikeastikin. Kartalle saa myös mäkien, puiden ja talojen varjot haluamaltaan kellonajalta, joten jo kotona näkee, osuuko ilta-aurinko laavulle. Tarkimmin sade ja pilvet liikkuvat Pohjoismaissa ja Baltiassa, ja eteenpäin pääsee {timeline_h} tuntia.

Yöllä samalta kartalta voi katsoa, missä näkyy tähtiä. Taivaan pimeys on laskettu satelliittikuvista, joissa kaupunkien valot erottuvat. Kun napautat jotakin paikkaa, saat arvion siitä, montako tähteä sieltä näkyy kirkkaana ja kuuttomana yönä. Helsingin keskustassa niitä on noin {stars_helsinki}, Itä-Lapin erämaassa noin {stars_lapland}. Jos laitat päälle myös pilvet, tähdet jäävät kartalle vain sinne, missä taivas on valitsemallasi hetkellä sekä pimeä että selkeä. Revontulia Polku ei osaa ennustaa, mutta ainakin tiedät, missä niitä kannattaisi odottaa.

## Lennä reitti ennen kuin lähdet

Korkeusprofiilista näkee, että mäki on jyrkkä, mutta on vähän eri asia nähdä se edessään. Kun reitti on valmis, paina **Lennä**. Kamera laskeutuu lähtöpaikalle ja kulkee koko matkan ilmakuvan yllä, ja mäet nousevat ympärilläsi. Reitti kohoaa maasta läpikuultavana seinänä, jonka väri voi kertoa jyrkkyyden tai polun vaikeuden, ja lähimmillä huipuilla, kylillä ja järvillä on nimet. Nousuissa lento hidastuu. Matkan 25 kilometriä menee noin puolessa minuutissa, ja profiilista vetämällä pääsee mihin tahansa kohtaan katsomaan, mihin aikaan olisit siellä ja millainen sää silloin on.

Se on osittain ihan vain hauska katsoa, mutta samalla saa aika hyvän käsityksen siitä, millainen päivä on edessä.

## Pyörällä rantaan ja meloen saareen

Retki ei aina pysy yhdessä lajissa. Polussa voit pyöräillä rantaan, meloa saareen ja jatkaa siellä juosten, ja kaikki tämä on yhtä reittiä. Maalla ja vesillä kulkee eri reititin, joka osuudella on oma vauhtinsa, ja lajin vaihtoonkin on varattu aikaa. Polku pitää mielessä senkin, mihin pyörä tai kajakki jäi, ja huomauttaa, jos reitti ei enää palaa hakemaan sitä.

Jos vaelluksesta tulee liian pitkä yhdelle päivälle, Polku tarjoutuu lisäämään siihen yöt. Yhdellä painalluksella retki jakautuu noin kahdeksan tunnin päiviin, ja yöpaikaksi tulee reitin varrelta laavu, tupa tai leirintäalue, jos sellainen on sopivalla kohdalla. Tilaa siellä ei tietenkään voi luvata kukaan. Jokaisella päivällä on sen jälkeen oma matkansa, nousunsa ja säänsä.

{{< shot src="multisport.webp" phone=true alt="Pyöräily, melonta ja juoksu yhtenä reittinä puhelimessa. Listassa näkyy vaihto pyörästä kajakkiin." >}}

## Miten sieltä pääsee takaisin?

Vaellus on usein mukavampi, jos sen ei tarvitse päättyä samaan paikkaan, josta se alkoi. Jos reitti kulkee rautatieaseman läheltä Suomessa tai Norjassa, Polku katsoo, milloin olet asemalla ja millä suoralla junalla pääset sieltä takaisin lähtöpaikkaan. Junat myös liikkuvat kartalla. Suomessa ne piirretään {trains_delay_s} sekuntia jäljessä, jolloin seuraava mitattu paikka on yleensä jo tiedossa eikä Polun tarvitse arvailla, missä juna on.

Bussi- tai raitiovaunupysäkkiä napauttamalla näet seuraavat lähdöt missä päin Suomea tahansa. Minusta tässä on mielenkiintoisinta se, miten pieneen tilaan aikataulut lopulta mahtuvat. Kun jokaisen vuoron jokainen pysähdys lasketaan jokaiselta aikataulun päivältä, lähtöjä oli 2026-12-26 aineistossa {bus_departures_millions} miljoonaa ja pysäkkejä noin {bus_stops}. Koko maan aikataulut vievät silti vain {bus_timetables_mb} megatavua, joten ne tulevat mukaan, kun tallennat Suomesta offline-kartan. Bussien myöhästymisiä Polku ei tiedä.

## Mitä matkalla voi tulla vastaan?

Polku käy valmiin reitin läpi ja etsii sen varrelta yli {alert_kinds} erilaista asiaa sen mukaan, milloin olet missäkin kohdassa. Osa on sellaisia, jotka tulisivat mieleen itsellekin, kuten ukkonen, pimeä tai jyrkkä mäki. Osaa ei välttämättä tulisi ajatelleeksi, esimerkiksi ampumarataa polun vieressä, polun yli kaatunutta puuta tai ruotsalaista saarta, joka on juuri silloin suljettu lintujen pesinnän takia. Talvella Polku katsoo lumivyörytiedotteesta, kulkeeko vaelluksesi sellaisella rinteellä, josta tiedote varoittaa, tai sen alapuolella. Jos jokin tietolähde ei vastaa, Polku kertoo senkin. Tyhjä lista ei saa näyttää siltä, että kaikki on kunnossa, jos sitä ei ole pystytty tarkistamaan.

Kun lähdet, paina puhelimessa **Matkaan**. Näet seuraavan käännöksen, ja saapumisaika lasketaan hetken päästä siitä vauhdista, jota oikeasti kuljet. Jos jotain sattuu, **Missä olet · 112** näyttää koordinaattisi hätäkeskukselle luettavassa muodossa ja lähimmän tien, jolle pääsee autolla. Sekin toimii ilman verkkoa, kun olet pitänyt sijainnin päällä matkan varrella. Näytön täytyy olla päällä koko ajan, koska selain ei saa sijaintiasi, kun puhelin on lukossa. Pitkälle retkelle kannattaa siis ottaa varavirtalähde.

{{< shot src="alerts.webp" alt="Maastopyöräreitti Polun kartalla. Vieressä on lista reitin huomioista, jotka on merkitty myös reitille." >}}

## Reitti, joka pysyy sormen perässä

Kun vedät reittiä kartalla, se piirtyy uudestaan sitä mukaa kuin sormesi liikkuu. Omalla Samsung Galaxy S26 Ultrallani uusi viiva oli joulukuun mittauksessa kartalla Jyväskylässä {phone_drag_jkl_lo}–{phone_drag_jkl_hi} ja Helsingissä {phone_drag_hki} millisekunnin päästä sormen liikkeestä, kun alueen reititysverkko oli ehditty valmistella. Avoimen lähdekoodin BRouterilta, jonka pohjalle Polun reititys maalla on rakennettu, samaan meni samalla puhelimella {phone_brouter_jkl_lo}–{phone_brouter_jkl_hi} ja {phone_brouter_hki_lo}–{phone_brouter_hki_hi} millisekuntia.

Nopeudesta on hyötyä muuhunkin kuin reitin vetämiseen. Kun yhden reitin laskeminen vie vain hetken, niitä voi laskea tuhansia, ja juuri siihen moni tämän sivun asioista perustuu. Ja kun laskenta tapahtuu omalla laitteella, uuden reitin saa myös metsässä, jossa ei ole kenttää, kunhan alue on tallennettu etukäteen. [Reitityksestä kertovalla sivulla](/fi/reititys/) voit verrata vanhaa ja uutta itse.

## Kaikki ominaisuudet aiheittain
