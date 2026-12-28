---
title: "Tietoa Polusta | Maksuton ulkoilukartta ja reittisuunnittelija"
description: "Tutustu maksuttoman ulkoilukartan ja reittisuunnittelijan ominaisuuksiin, Polun syntytarinaan ja Tommi Contursin ajatuksiin sen kehittämisestä."
translationKey: "about"
layout: "plain"
kind: "Polku"
h1: "Tietoa Polusta"
lede: "Polku on maksuton ulkoilukartta ja usean lajin reittisuunnittelija, joka yhdistää yksityiskohtaiset kartat, sääennusteet ja retkien suunnittelun. Se toimii selaimessa kaikkialla maailmassa ilman asennusta tai käyttäjätiliä."
---

Olen [Tommi Contursi](https://github.com/TommiContursi) ja kehitän [Polkua](https://polkumap.com/?lang=fi) vapaa-ajallani Jyväskylässä. Jos joku olisi muutama vuosi sitten kysynyt, mitä kaikkea haluaisin omalta karttapalvelultani, olisin todennäköisesti saanut aikaiseksi aika pitkän listan. Siinä tuskin olisi kuitenkaan lukenut, että haluan seurata junan kulkua Norjassa, tutkia järvien syvyyskäyriä Kanadassa tai laskea, kuinka paljon pidemmän lenkin olen valmis ajamaan päästäkseni kotini lähellä polulle, jolla en ole vielä käynyt. Nyt olen käyttänyt aikaa näihin kaikkiin.

Alun perin halusin suunnitella samalla kartalla maasto- ja maantiepyörälenkkejä, melontaretkiä ja polkujuoksulenkkejä. Halusin myös käyttää sitä yhtä lailla ulkomailla kuin Suomessa. Nykyään voin esimerkiksi suunnitella vaelluksen Ranskan ja Sveitsin rajalla niin, että molempien maiden viralliset maastokartat näkyvät vierekkäin ja saan sääennusteen koko reitin varrelle. [Polun ominaisuuksista](/fi/ominaisuudet/) kokosin oman sivun.

## Mistä kaikki sai alkunsa?

Olen aina ollut kiinnostunut kartoista. Pienenä saatoin uppoutua kartan tutkimiseen tuntikausiksi. Piirsin ruutuvihkoon omia kuvitteellisia maailmojani vähän samaan tyyliin kuin Keski-Maa on kuvattu Tarussa sormusten herrasta. Vieläkin saatan viettää illan tutkimalla jonkin alueen polkuja ja vesistöjä, vaikkei minulla olisi minkäänlaista suunnitelmaa lähteä sinne. Muistan, miten huikealta tuntui, kun Google Earthilla pääsi ensimmäistä kertaa tutkimaan melkein mitä tahansa paikkaa maapallolla. OpenStreetMapissa minua innosti erityisesti se, että jos kartalta puuttui jotain, pystyin itse lisäämään sen.

Aloitin [OpenStreetMapin](https://www.openstreetmap.org/) täydentämisen vuonna 2010, jolloin esimerkiksi Espookin oli vielä suurelta osin valkoista aluetta kartalla. Tallensin omia reittejäni GPS-laitteilla ja täydensin karttaa GPX-tallenteiden pohjalta. Erityisesti maastopyöräilyn myötä tuli kartoitettua paljon polkuja ja niiden ominaisuuksia. Pari vuotta sitten tein myös [maastopyöräilyyn tarkoitetun karttatyylin JOSM-editoriin](https://github.com/TommiContursi/MTB-TrailMap-JOSM-Style), jonka avulla pystyy näkemään karttaa muokatessa esimerkiksi polkujen teknisen vaativuuden, nousujen jyrkkyyden, leveyden, näkyvyyden ja pinnan sekä sen, mistä poluista tietoja vielä puuttuu.

Harrastan muun muassa maastopyöräilyä, gravel- ja maantiepyöräilyä sekä kiipeilyä. Olen käyttänyt vuosien varrella lukuisia erinomaisia kartta-, reitti- ja sääpalveluita, kuten [Trailmapiä](https://trailmap.fi/), [Stravaa](https://www.strava.com/), [Komootia](https://www.komoot.com/), [Windy.appia](https://windy.app/), [Orcaa](https://getorca.com/) ja [Maanmittauslaitoksen karttoja](https://www.maanmittauslaitos.fi/kartat-ja-paikkatieto). Jokaisessa on omat vahvuutensa, mutta usein olen päätynyt käyttämään useampaa palvelua saman retken suunnitteluun. Monesti yhdessä palvelussa on ollut jokin erinomainen ominaisuus, jonka olisin halunnut yhdistää toisen palvelun karttaan tai reittisuunnitteluun. Välillä olen myös ihmetellyt, miksei jotakin mielestäni varsin hyödyllistä ominaisuutta löydy oikein mistään.

Meloessa minua kiinnostaa esimerkiksi se, mistä päin tuulee siinä vaiheessa, kun olen ylittämässä selkää. Olin jo katsonut kartalta reitin, syvyyskäyrät ja väylät ja toisesta palvelusta tuuliennusteen. Jostain syystä minun piti silti itse arvioida, mihin aikaan olisin missäkin ja mitä ennuste käytännössä tarkoittaisi oman retkeni kannalta. Jos kerran tiedän, mistä lähden, milloin lähden ja kuinka nopeasti yleensä melon, miksei kartta voisi laskea sitä puolestani?

Ja kun sen on kerran laskenut, olisi tietysti kiva tietää, mitä tapahtuisi, jos kiertäisinkin saaren toiselta puolelta tai lähtisin pari tuntia myöhemmin. Entä jos jatkaisin matkaa seuraavana aamuna pyörällä? Aika moni Polun ominaisuuksista on saanut alkunsa siitä, että olen ollut suunnittelemassa jotain ihan muuta ja jäänyt miettimään, miksei tällaistakin asiaa voisi selvittää suoraan kartalta.

## Miten päädyin tekemään omaa karttapalvelua?

Tein ensimmäiset tietokonepelini vuonna 1999 ollessani 12-vuotias ja aloitin työt graafisena suunnittelijana 15-vuotiaana. Sen jälkeen olen työskennellyt median, graafisen suunnittelun, verkkopalveluiden ja digitaalisten tuotteiden parissa. Olen koulutukseltani kauppatieteiden maisteri, pääaineenani tietojärjestelmätiede, ja vuodesta 2017 lähtien olen työskennellyt [Nordic Business Forumilla](https://www.nbforum.com/), jossa nykyisin vastaan digitaalisesta kehityksestä ja IT:stä.

Olen aina tykännyt rakentaa omia juttuja, ja tekoälyn myötä olen innostunut siitä uudelleen ihan tosissani. Käytän Polun kehittämiseen pääasiassa [OpenAI Codexia](https://developers.openai.com/codex/), [Claude Codea](https://code.claude.com/) ja [Google Antigravitya](https://antigravity.google/). Vielä vähän aikaa sitten en olisi kuvitellutkaan ryhtyväni rakentamaan vapaa-ajallani esimerkiksi omaa reititysmoottoria melontaan. Nyt voin kokeilla useampaa tapaa ratkaista sama ongelma, mitata niiden välisiä eroja ja tarvittaessa tehdä koko homman uudelleen, jos keksin paremman tavan.

Polun ensimmäinen versio julkaistiin 2026-10-12. Jo 2026-10-14 reittisuunnittelussa pystyi yhdistämään eri lajeja ja suunnittelemaan useamman päivän retkiä taukoineen ja yöpymisineen. Ensimmäisten kahden kuukauden aikana olen rakentanut myös omaa paikkatietoinfrastruktuuria, kehittänyt vesireititystä, tuonut mukaan kansallisia kartta-aineistoja ja käyttänyt paljon aikaa olemassa olevien ominaisuuksien nopeuttamiseen ja testaamiseen. Kehitystä voi seurata [Polun muutoslokista](/fi/muutosloki/).

## Mitä kaikkea yhdellä kartalla voi tehdä?

Jos pyöräilen järven rantaan, melon saareen, yövyn siellä ja käyn aamulla juoksemassa, olen omasta mielestäni tehnyt yhden retken. Olen aina ihmetellyt, miksi joutuisin suunnittelemaan sen useana erillisenä reittinä. [Polussa koko retken voi suunnitella kerralla](https://polkumap.com/?v=1&r=wxdnJwdzvCvhAf%40~f%40onE~H%7BfA&m=awa&s=mpu&a=mtb&lang=fi). Voin valita jokaiselle osuudelle oman lajin, reittityylin ja vauhdin sekä varata aikaa taukoihin, lajien vaihtoon ja yöpymisiin. Polku auttaa myös etsimään yöpymispaikkoja matkan varrelta.

[Reitin säässä](https://polkumap.com/?v=1&r=kfjvJkgbpCb%60%40juEfaAfcEzJfh%40&m=awa&a=gravel&s=gpu&lang=fi) minua innosti alun perin se, että saisin ennusteen juuri siihen aikaan, kun olen arviolta missäkin kohdassa. Sitten tajusin, että tämähän toimii myös toisinpäin. Jos melon vastatuuleen, minulla menee matkaan kauemmin, jolloin seuraavan selän ylitykseen pitääkin katsoa ennuste myöhemmälle ajalle. Nyt voin vertailla, miten lähtöajan vaihtaminen vaikuttaa matkan kestoon ja kuinka suuren osan matkasta olisin sateessa, vastatuulessa, aallokossa tai pimeässä. Voin myös kertoa, mihin aikaan haluan olla perillä, ja suunnitella lähdön sen perusteella.

Melontaa varten rakensin oman reititysmoottorin. Jos saaren voi kiertää kummalta puolelta tahansa, saatan hyvinkin valita pidemmän reitin, jos pääsen melomaan saaren suojassa. Polku laskee reittiä [valitsemani kulkuvälineen ja omien mieltymysteni mukaan](/fi/oppaat/melontareitti/) ja ottaa saatavilla olevista tiedoista huomioon esimerkiksi tuulen, arvioidun aallokon, syvyydet, kivet, väylät, kaislikot ja kosket. Reitille voi osua myös pätkä, jolla kajakki pitää kantaa järvestä toiseen. Vesillä kannattaa aina tarkistaa viralliset merikartat ja todelliset olosuhteet.

[Maastopyörälenkkiä suunnitellessani](/fi/maastopyoraily/) haluan tietää, millaisia polkuja reitille osuu. Nousumetrejä voi olla kahdella lenkillä täsmälleen saman verran, mutta minua kiinnostaa kummasti, ajanko ne loivasti nousevaa metsätietä vai jyrkkää ja teknisesti vaativaa polkua pitkin. Siksi halusin pystyä värittämään myös korkeusprofiilin esimerkiksi alustan ja polun teknisen vaativuuden mukaan. Samoja tietoja voi hyödyntää jo reittiä laskettaessa.

Välillä tiedän polun tarkkuudella, mistä haluan ajaa. Silloin voin seurata polkua sormella kartalla, vetää reittiä toiseen paikkaan, vaihtaa reittityyliä kesken lenkin tai piirtää puuttuvan osuuden vapaalla kädellä. Huomattavasti useammin tiedän lähinnä sen, paljonko minulla on aikaa ja millaisessa maastossa tekisi mieli ajaa. Silloin pyydän [Polkua ehdottamaan lenkkejä](/fi/reititys/#routing-results).

Suunnitellut reitit voi tallentaa omalle laitteelle tai jakaa muille linkillä. Kelloa tai pyörätietokonetta varten Polku tekee reitistä sopivan tiedoston, ja Garminin, Suunnon ja Wahoon tiedostossa ovat mukana myös käännösohjeet. Muista sovelluksista Polkuun voi tuoda GPX-, KML-, FIT- ja TCX-tiedostoja. Karttoja, reittejä ja reititysaineistoja voi ladata omalle laitteelle käytettäväksi alueilla, joilla ei ole verkkoyhteyttä.

## Karttoja tulee tutkittua ihan muutenkin

Minulle riittää usein se, että avaan kartan jostain päin maailmaa. Saatan esimerkiksi päätyä tutkimaan Norjan vuoristoa, Kilpisjärven tuntureita tai [Kolin maastoja](https://polkumap.com/?sport=mtb&lang=fi#12.3/63.08/29.80/0/45) ilman minkäänlaista aikomusta lähteä sinne. Vaihtelen maastokartan ja ilmakuvan välillä, kääntelen maastoa kolmiulotteisena ja katson, mistä polku jatkuu, miltä metsä näyttää ja miten jyrkästi rinne laskee rantaan. Paikoitellen korkeuskäyrät näkee jopa metrin välein.

Auringonlaskun kellonajan saa selville aika monesta paikasta. Minua kiinnostaa, missä vaiheessa aurinko katoaa juuri tuon mäen taakse ja paistaako se enää illalla siihen kohtaan rantaa, johon ajattelin pystyttää teltan. Polussa voin siirtää kellonaikaa ja seurata, miten mäkien, puiden ja rakennusten varjot liikkuvat kartalla. Pimeän tultua näen myös, mitkä tiet ja polut on valaistu.

Yhdelle kartalle on tullut kerättyä aikamoinen määrä tietoa. Kesällä saatan katsoa sadetutkasta ja salamahavainnoista, mihin suuntaan ukkonen on menossa, tai seurata tuulta ja laivaliikennettä. Talvella samalta kartalta löytyvät muun muassa ladut, talvikunnossapidettävät väylät, moottorikelkkareitit, jäätiet ja lumitilanne. Retkeä suunnitellessa minua kiinnostaa usein sekin, mistä saa vettä tai missä voisi pitää tauon. Siksi kartalta voi etsiä esimerkiksi lähteitä, laavuja, autiotupia, tulentekopaikkoja ja uimarantoja.

Minusta on aika hauskaa, että voin käyttää korkeusmallia selvittääkseni, kuinka raskas jokin polku on ajaa ylämäkeen. Jonkun on ensin pitänyt käydä kartoittamassa polku, mutta hänen ei ole tarvinnut kulkea sitä molempiin suuntiin pyörällä ja arvioida jokaista nousua erikseen. Polku laskee nousujen jyrkkyydet ja yhdistää ne tietoihin polun pinnasta ja teknisestä vaativuudesta. Maanmittauslaitoksen aineistosta taas löytyy polkuja, joita kukaan ei ole vielä piirtänyt OpenStreetMapiin. Minä ainakin haluan nähdä nekin kartalla.

Polussa voi myös valita yksittäisen polun, tien, järven tai muun karttakohteen ja tutkia, mitä siitä tiedetään. Pidän tärkeänä, että käyttäjä pystyy erottamaan kartoitettuun tietoon perustuvat ominaisuudet laskennallisista arvioista ja näkemään myös sen, mitä tietoja ei ole saatavilla. Tyhjä kohta kartalla ei vielä tarkoita, ettei siellä olisi mitään. Tämä on asia, joka on tullut vuosien OpenStreetMap-kartoittamisen aikana varsin tutuksi.

## Milloin jokin ominaisuus on valmis?

Haluaisin tehdä Polusta yhden maailman parhaista kartta- ja reittisuunnittelupalveluista. Jos olen lähdössä melomaan viikonlopuksi, vertaan Polkua parhaaseen tuntemaani melontakarttaan. Kun lähden maastopyöräilemään, vertaan sitä siihen palveluun, jolla saan mielestäni suunniteltua parhaat maastopyörälenkit. Minusta olisi aika kummallista tyytyä molemmissa vähän huonompaan lopputulokseen vain siksi, että sain ne mahtumaan samaan sovellukseen.

Yksi yllättävän vaikea kysymys on ollut, kuinka paljon olen valmis ajamaan ylimääräistä päästäkseni polulle, jolla en ole koskaan käynyt. En viitsisi ajaa toiselle puolelle Jyväskylää muutaman sadan metrin takia. Jos sieltä sen sijaan löytyy kokonainen polkuverkosto, jolla en ole käynyt, lähden sinne oikein mielelläni. Kun tuon omat lenkkini Stravasta tai Garminista Polkuun, voin kokeilla käytännössä, millaisia reittejä se ehdottaa ja kuinka suuri osa kustakin lenkistä olisi minulle uutta.

Jos pyydän Polulta lenkkiehdotuksia ja kaikki kolme kiertävät saman järven hieman eri teitä pitkin, minulla on oikeastaan vain yksi vaihtoehto. Jos taas jokainen ehdotus vie eri suuntaan, mutta kahdella lenkillä ajaisin enimmäkseen asfaltilla, valinta on maastopyörällä aika helppo. Silloin kun minun tekisi mieli ajaa kaikki kolme, aletaan olla aika lähellä sitä, mitä olen yrittänyt saada aikaan. [Kokeilin tätä Jyväskylässä maastopyörälenkkiä suunnitellessani](/fi/reititys/). Polku kävi läpi {loops_tried_lo}–{loops_tried_hi} eri vaihtoehtoa ja näytti kolme lenkkiehdotusta {loops_on_lo}–{loops_on_hi} sekunnissa, kun alueen reititysverkko oli valmiina.

Maalla Polun reititys perustuu avoimen lähdekoodin [BRouteriin](https://brouter.de/), jota voi käyttää myös esimerkiksi OsmAndissa ja Locus Mapissa. Käänsin BRouterin WebAssemblyksi, jotta reittejä voisi laskea suoraan puhelimen selaimessa myös ilman verkkoyhteyttä. Sen aineistojen ja reitinvalintaan vaikuttavien laskentamallien pohjalta olen kehittänyt myös omaa reititystä. Polku valmistelee alueen tiet ja polut taustalla, jotta se ehtii hakea uuden reitin jo sillä aikaa, kun siirrän sormeani kartalla. Lopullinen reitti lasketaan, kun päästän irti. Vesillä käytän kokonaan omaa reititysmoottoria.

Omalla Samsung Galaxy S26 Ultrallani kymmenen kilometrin reittiosuuden laskemiseen kului mittauksissani noin {about_phone_route_min}–{about_phone_route_max} sekuntia. Kokeilin myös, kuinka nopeasti saisin Polun omalta reitityspalvelimelta maantiepyöräreitin Helsingistä Ouluun. Joulukuun testeissä ensimmäinen versio reitistä tuli noin {about_long_route_after} sekunnissa, kun siihen aiemmin meni {about_long_route_before} sekuntia. Polku tarkentaa reittiä vielä sen jälkeen. Leppävaarasta Nuuksioon suunnitellulla maastopyöräreitillä alustavan reitin laskenta nopeutui noin {about_drag_before} sekunnista {about_drag_after_ms} millisekuntiin, kun alueen reititysverkko oli valmiina laitteella.

Olen käyttänyt aivan kohtuuttoman määrän aikaa siihen, mitä tapahtuu, kun siirrän sormeani puhelimen näytöllä muutaman millimetrin. Jos reittiviiva seuraa sormea kartalla, tuskin kukaan tulee ajatelleeksi, kuinka monta kertaa puhelin ehtii laskea reitin uudelleen. Jos viiva jää jälkeen, sen huomaa heti. Minua kiinnosti, miten tätä voisi mitata.

Niinpä kokeilin, mitä tapahtuu, kun samaa reittipistettä siirretään kartalla {drag_spots} kertaa, {drag_per_second} kertaa sekunnissa. Kuinka monen siirron jälkeen uusi reitti ehtii oikeasti näkyä kartalla? [Helsingin esimerkissä](/fi/reititys/#speed-h) BRouter laski reitit suoraan laitteella ja reittiviiva ehti päivittyä {drag_hki_lines_old} kertaa. Kun Polku valmisteli alueen reititysverkon etukäteen ja käytti sitä reitin näyttämiseen vedon aikana, viiva päivittyi samassa ajassa {drag_hki_lines_new} kertaa. Parhaiten eron huomaa, kun katsoo molempia karttoja vierekkäin. Kummassakin reittiä pystyi muokkaamaan sormella, joten sen kohdan olisin voinut ruksia ominaisuuslistalta jo paljon aikaisemmin.

Graafisena suunnittelijana pidän yhtenä koko projektin vaikeimmista tehtävistä sitä, miten saan kaiken tämän mahtumaan puhelimen näytölle. Jos haluan lähteä tunniksi kävelylle, en todellakaan halua käydä läpi kaikkia niitä asetuksia, joita olen itse ollut sinne lisäämässä. Toisaalta voin käyttää kokonaisen illan siihen, että suunnittelen viikon mittaista retkeä ja tutkin yksittäisiä polkuja matkan varrelta. Molemmissa tapauksissa avaan saman kartan.

## Miksi Polku on maksuton?

Kun lisäsin ensimmäisiä polkujani OpenStreetMapiin, en tietenkään osannut kuvitella, että rakentaisin joskus kokonaisen karttapalvelun sen aineiston varaan. Nyt voin istua kotona Jyväskylässä ja suunnitella retkeä toisella puolella maapalloa pitkälti sen ansiosta, että joku muukin on käyttänyt vapaa-aikaansa lähialueensa kartoittamiseen. Minusta siinä on edelleen jotain aivan uskomattoman hienoa.

Kauppatieteiden maisterina ja erilaisia verkkopalveluita työkseni kehittäneenä ymmärrän varsin hyvin, että tällaisten palveluiden kehittäminen ja ylläpito maksavat. Olen itsekin maksanut vuosien varrella useista kartta-, reitti- ja sääpalveluista. Välillä olen tosin ihmetellyt, kuinka monta erillistä maksullista tilausta saatan tarvita yhden retken suunnitteluun. Erityisesti ajatus siitä, että mahdollisuus ottaa kunnollinen maastokartta mukaan metsään ilman verkkoyhteyttä riippuisi siitä, onko varaa maksaa kuukausimaksua, sotii aika vahvasti omaa ajatusmaailmaani vastaan.

Minulle Polku on ennen kaikkea harrastus. Kehitän sitä vapaa-ajallani ja maksan itse palvelimet, verkkotunnukset ja muut kulut. Ajatus ei lopulta eroa kovinkaan paljon siitä, kun aikanaan käytin iltojani OpenStreetMapin täydentämiseen. Silloinkin minusta oli hienoa, että kun olin kerran nähnyt vaivan, kuka tahansa muukin pystyi hyödyntämään sitä.

Minusta olisi hienoa, jos joku löytäisi Polun avulla uuden harrastuksen, uskaltautuisi tutkimaan uusia paikkoja tai pystyisi suunnittelemaan sellaisen retken, johon olisi aikaisemmin tarvinnut useita maksullisia palveluita. Luonnossa liikkumisen, reitin löytämisen ja turvallisen retkeilyn ei mielestäni pitäisi riippua ihmisen tulotasosta. Polkua voi käyttää maksutta ilman käyttäjätiliä.

## Mitä kaikkea avoimella tiedolla voi tehdä?

OpenStreetMapin lisäksi Polku hyödyntää lukuisia avoimia kartta-, sää- ja paikkatietoaineistoja. Suomessa olemme näiden suhteen varsin hyvässä asemassa. [Maanmittauslaitos](https://www.maanmittauslaitos.fi/kartat-ja-paikkatieto), [Ilmatieteen laitos](https://www.ilmatieteenlaitos.fi/avoin-data), [Suomen ympäristökeskus](https://www.syke.fi/), [Väylävirasto](https://vayla.fi/), [Fintraffic](https://www.fintraffic.fi/) ja Jyväskylän yliopiston [LIPAS-palvelu](https://lipas.fi/) tarjoavat valtavan määrän hyödyllistä tietoa. Vastaavia aineistoja löytyy myös monista muista maista.

Jos joku olisi kysynyt minulta Polun alkuaikoina, tarvitsenko kartalle junien sijaintitietoja, olisin varmaan ihmetellyt, mitä ihmettä niillä tekisin. Toisaalta jos tiedän, mihin aikaan olen kävellen juna-asemalla, miksen saman tien katsoisi, millä junalla pääsen takaisin lähtöpaikan lähelle? Nykyään voin tehdä sen sekä Suomessa että Norjassa. Aika usein uuden aineiston löytyminen johtaa siihen, että alan miettiä, mitä saisin siitä irti yhdistämällä sen johonkin aivan muuhun Polussa jo olevaan tietoon.

Polun taustalla on myös paljon avoimen lähdekoodin teknologiaa, kuten [MapLibre](https://maplibre.org/) ja BRouter. Kehittämisen myötä olen itsekin rakentanut työkaluja suurten paikkatietoaineistojen automaattiseen käsittelyyn ja jakeluun. Haluaisin tulevaisuudessa osallistua entistä enemmän myös laajemman paikkatietoyhteisön kehittämiseen, oli kyse sitten paremmasta kartta-aineistosta, kartoitustyökaluista, uudelleenkäytettävistä algoritmeista tai olemassa olevien avoimen lähdekoodin projektien kehittämisestä.

Vaikka kehitän Polkua itse, jo pelkästään [aineistoja ja niiden tekijöitä koskevan sivun](/fi/aineistot-ja-lisenssit/) pituudesta saa jonkinlaisen käsityksen siitä, kuinka monen ihmisen työtä kartalla näkyy. Kokosin sinne myös tiedot Polussa käyttämistäni teknologioista ja lisensseistä.

## Mihin haluan viedä Polkua?

Olen miettinyt, kuinka monen mielenkiintoisen paikan ohi olen vuosien varrella pyöräillyt tietämättä, mitä muutaman sadan metrin päässä risteyksestä olisi ollut. Haluaisin, että Polku kertoisi siitä siinä vaiheessa, kun olen vielä siinä risteyksessä. Vielä parempi olisi, jos se osaisi ehdottaa minulle jo kotona lenkkiä, jolla pääsisin käymään useammassakin tällaisessa paikassa.

Osan tästä olen jo saanut toimimaan. Voin tuoda Polkuun omat lenkkini, katsoa missä olen liikkunut, pyytää reittiehdotuksia minulle uusilta poluilta ja käyttää omia toteutuneita vauhtejani matka-ajan arviointiin. Minua kiinnostaa, kuinka paljon tarkemmin voisin arvioida esimerkiksi maastopyörälenkin keston, jos huomioisin erikseen sen, kuinka nopeasti ajan erilaisilla poluilla ja erilaisissa olosuhteissa.

Haluan kehittää edelleen offline-käyttöä, navigointia, kolmiulotteisia karttoja, vesillä liikkumista, talviurheilua, mobiilisovelluksia sekä integraatioita esimerkiksi Garminin, Stravan ja muiden ulkoilupalveluiden kanssa. Vesillä liikkumiseen liittyy vielä valtavasti mielenkiintoisia mahdollisuuksia esimerkiksi vuorovesien, virtausten, maailmanlaajuisten syvyysaineistojen ja erilaisten säämallien hyödyntämisessä.

[Polku toimii jo nyt kaikkialla maailmassa](https://polkumap.com/?lang=fi). Suomessa, Ruotsissa, Norjassa ja Virossa olen panostanut erityisesti kartta-aineistojen saatavuuteen, yksityiskohtaisuuteen ja suorituskykyyn. Polulla on näistä maista omilta palvelimilta jaeltavia paikkatietoaineistoja, joiden avulla kartta toimii nopeammin ja on vähemmän riippuvainen ulkopuolisista palveluista. Maailmanlaajuisten aineistojen lisäksi Polku hyödyntää kansallisia ja paikallisia tietolähteitä, kuten Maanmittauslaitoksen maastokarttaa Suomessa, [Kartverketin karttoja](https://www.kartverket.no/) Norjassa ja monen muun maan virallisia karttoja.

Kun katson [Polun ominaisuuslistaa](/fi/ominaisuudet/), huomaan, että se osaa jo nyt huomattavasti enemmän kuin osasin kuvitella aloittaessani koko projektia. Siitä huolimatta minulla on tällä hetkellä sellainen tunne, että olen vasta päässyt alkuun. Mitä enemmän opin eri maiden aineistoista ja siitä, mihin kaikkeen ihmiset karttaa käyttävät, sitä pidemmäksi oma työlistani kasvaa.

## Palautetta ja ajatuksia

Jos kokeilet Polkua, kuulisin mielelläni, mitä olit tekemässä ja miten se onnistui. Jos esimerkiksi pyysit Polkua ehdottamaan maastopyörälenkkiä etkä olisi mistään hinnasta lähtenyt ajamaan niistä yhtäkään, minua kiinnostaa tietää, mistä olisit itse ajanut ja miksi. Sellaisesta palautteesta on minulle valtavasti hyötyä.

Kerro ihmeessä myös, jos löysit Polun avulla uuden retkikohteen tai olet joskus karttaa käyttäessäsi miettinyt, miksei jotakin asiaa voisi tehdä paremmin. Aika lailla sellaisista ajatuksista koko Polku sai alkunsa. Toivottavasti Polusta on sinulle yhtä paljon iloa luonnossa liikkuessasi kuin minulle sen kehittämisessä.

**Tommi Contursi**

[GitHub](https://github.com/TommiContursi) · [LinkedIn](https://fi.linkedin.com/in/tommicontursi/) · [feedback@polkumap.com](mailto:feedback@polkumap.com)

**[Lähde tutkimaan Polkua](https://polkumap.com/?lang=fi)**

Löysitkö virheen tai onko sinulla idea? [Anna palautetta]({{< relref "palaute" >}}).
