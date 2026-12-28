---
title: "Maastopyöräilykartta: polut vaikeusluokittain | Polku"
description: "Ilmainen maastopyöräilykartta: polut väritettynä S-luokan ja ylämäen vaikeuden mukaan, MTB-reititys, lenkkigeneraattori, reitin sää ja offline-kartat."
translationKey: "sport-mtb"
layout: "sport"
open: "/?sport=mtb"
kind: "Maastopyöräily"
h1: "Maastopyöräily\u00adkartta ja MTB-reittisuunnittelu"
lede: "Polku näyttää, missä polut kulkevat, kuinka teknisiä ne ovat ja kuinka vaikeita ne ovat nousta polkemalla. Lenkkigeneraattori etsii sinulle sopivia polkuja satojen tai tuhansien vaihtoehtojen joukosta, ja korkeusprofiilista näet nousut, pinnat ja vaikeusasteet. Reittisää kertoo vielä, millaisiin olosuhteisiin olet lähdössä."
hero:
  shot: "trails.webp"
  alt: "Polun kartta, jossa polut on väritetty maastopyöräilyn vaikeuden mukaan."
scene: "bike"
example: "/fi/ominaisuudet/#pääseekö-tuon-mäen-ylös-polkemalla"
exampleTitle: "Miten vaikea mäki on ajaa ylös?"
end: "Löydä seuraava polkusi"
guides: ["/oppaat/reittigeneraattori", "/oppaat/reitin-suunnittelu", "/oppaat/offline-kartta"]
---

## Polkujen vaikeus näkyy kartalla värinä
Kun valitset lajiksi maastopyöräilyn, polut värittyvät vaikeusluokan mukaan. Turkoosi S0− on hyvin helppo polku, ja siitä asteikko jatkuu teknisimpiin S6-polkuihin asti. Lähempää katsottuna luokka lukee myös polun vieressä. Valkoinen reuna kertoo, ettei kukaan ole vielä luokitellut polkua, joten sen kohdalla ei kannata olettaa mitään.

Napauta polkua, niin näet koko polun korkeusprofiilin, pinnan ja leveyden sekä sen, miten jyrkkä se on juuri siinä kohdassa ja kuinka hyvin polku erottuu maastosta. Vaikeusluokat ja muut polkujen tiedot tulevat OpenStreetMapista. Jos jokin tieto puuttuu, kortista pääsee myös lisäämään sen.

## Näet etukäteen, pääseekö mäen ylös polkemalla
S-luokasta ei vielä näe, onko samaa polkua mahdollista ajaa ylämäkeen. Siksi Polku arvioi poluille myös nousun vaikeuden asteikolla ↑S0–↑S5. Valitse **Polkujen värit** -kohdasta **Nousu** tai **Molemmat**, niin nuolet näyttävät, kumpaan suuntaan polku nousee.

![Nousun vaikeus Polun 3D-kartalla: värit kertovat, miten raskas polku on ajaa ylös, ja nuolet osoittavat ylämäkeen.](uphill.webp)

Taustalla Polku lukee korkeusmallia polkua pitkin, tasoittaa korkeudet ja luokittelee lyhyet pätkät jyrkkyyden mukaan. Irtonainen pinta ja tekninen polku nostavat luokkaa. Jos joku on merkinnyt nousun vaikeuden suoraan OpenStreetMapiin, Polku käyttää sitä.

## Karttatasot, joista on apua maastopyöräilyssä
Osa tasoista on valmiiksi päällä, kun lajina on maastopyöräily. Loput löytyvät kohdasta **Tasot**. Linkit avaavat kartan niin, että taso on jo päällä.

- **Polkujen tiedot** näyttää kapeat, huonosti erottuvat, umpeen kasvaneet ja märät polut sekä kaatuneet puut, kahluupaikat, aidat ja portit. Päällä valmiiksi.
- [**Kulkurajoitukset**](https://polkumap.com/?sport=mtb&layers=access&lang=fi) merkitsee punaisella väylät, joilla pyöräily on kielletty. Portin väristä näkee, kuka siitä saa kulkea.
- [**Viralliset reitit**](https://polkumap.com/?sport=mtb&layers=lipasRoutes&lang=fi) tuo kartalle Suomen LIPAS-rekisterin maastopyöräreitit ja Sveitsissä maan omat merkityt MTB-reitit.
- [**Merkityt MTB-reitit**](https://polkumap.com/?sport=mtb&layers=wmtMtb&lang=fi) näyttää OpenStreetMapiin merkityt reitit muualla maailmassa.
- [**Rinteen jyrkkyys**](https://polkumap.com/?sport=mtb&layers=slope&lang=fi) värittää yli {slope_deg} asteen rinteet. Vuoristossa siitä näkee nopeasti, millaisen rinteen poikki polku kulkee.
- [**Valaistut reitit**](https://polkumap.com/?sport=mtb&layers=lit&lang=fi) auttaa löytämään iltalenkille väylät, joilla on valot.
- **Talvikartta** kertoo lumen aikaan, mitkä väylät aurataan ja mitkä avautuvat todennäköisesti ensimmäisinä.

Pohjakartan voi vaihtaa maaston mukaan. Suomessa Maanmittauslaitoksen maastokartta näyttää suot, kalliot ja jyrkänteet, ja ilmakuvasta erottuvat hakkuuaukeat ja avokalliot. Kolmiulotteisella kartalla taas hahmottaa parhaiten, mihin suuntaan rinteet laskevat.

## Miten Polku valitsee polut reitille?
Kun lisäät kartalle kaksi pistettä, reititys ei etsi lyhintä vaan maastopyörälle sopivinta tietä. Se punnitsee jokaisella pätkällä, onko kyseessä polku vai tie, millainen pinta on, kuinka vaikea polku on ja paljonko matkalla noustaan. Reittityylillä kerrot, mitä itse painottaisit:

- **Tasapainoinen** ottaa polkuja matkan varrelta, mutta vain vähän teknisiä
- **Sujuvat polut** lisää polkuja ja pitää ne edelleen helppoina ajaa
- **Tekninen** laittaa polut etusijalle, myös kivikkoiset ja vaikeat
- **Helppo** välttää nousuja ja mahdollisuuksien mukaan pääteitä
- **Teitä polulle** ajaa siirtymän teitä ja pyöräteitä pitkin

Tyylin voi valita koko reitille tai vain yhdelle osuudelle. Voit siis ajaa siirtymän asfalttia pitkin ja vaihtaa teknisille poluille vasta metsän reunassa. **Hienosäädä**-kohdassa voit vielä kieltää heikot polut ja kaatuneet puut, rajata polkujen vaikeutta ja päättää, saako reitti käyttää lauttaa.

Myös sateella on väliä. Jos lähtöpaikassa on satanut kunnolla viimeisen vuorokauden aikana, Polku kiertää mutaisia polkuja ja märkiä juurakoita, kun järkevä kiertotie löytyy. Yksityisiksi merkityt väylät reitti kiertää aina, ellet itse salli niitä. Jos tiedät tarkalleen, mitä polkuja haluat ajaa, valitse **Jäljitä** ja piirrä ne sormella.

## Anna Polun ehdottaa lenkkiä
Uudessa paikassa on vaikea tietää, mistä aloittaa. Kerro reittigeneraattorille lähtöpaikka, matka tai aika ja halutessasi suunta, niin saat kolme erilaista lenkkiä. Maastopyörällä Polku suosii vaihtoehtoja, joilla on paljon polkua, ja karsii niitä, joilla ajettaisiin samaa pätkää edestakaisin tai päädyttäisiin umpikujaan.

![Kolme maastopyörälenkkiä samasta lähtöpaikasta Polun kartalla, vieressä niiden pituudet, nousut ja vaikeudet.](roundtrip.webp)

Lenkkien vertailu alkaa vaikeimmasta polusta. Näet, kuinka paljon kutakin vaikeusluokkaa on ja missä kohdassa, ja saat tiedon myös paikoista, joissa pyörää joutuu luultavasti taluttamaan. Voit vetää ehdotusta kartalla ja lisätä siihen polun, jonka haluat ehdottomasti ajaa. Kun olet tuonut Polkuun Strava- tai Garmin-historiasi, voit pyytää lenkkejä myös poluille, joilla et ole vielä käynyt.

## Mitä kannattaa katsoa ennen lähtöä?
Korkeusprofiilin voi värittää jyrkkyyden, polun vaikeuden, nousun vaikeuden, pinnan tai leveyden mukaan. Kun viet sormen profiilin päälle, sama kohta näkyy kartalla. **Huomiot** kokoaa yhteen reitin yllätykset: poikki kaatuneet puut, jyrkät nousut ja laskut, portit, kahluupaikat ja pätkät, joilla pyöräily on kielletty. Monessa niistä on nappi **Vältä tätä**, joka suunnittelee kiertotien puolestasi.

![Maastopyöräreitin huomiot Polun kartalla: lista yllätyksistä ja niiden paikat reitin varrella.](alerts.webp)

Reitin sää lasketaan sen mukaan, missä olet milloinkin. Näet siis tuulen, lämpötilan ja sateen jokaisessa kohdassa jopa {forecast_days} päivää eteenpäin, ja myös sen, kuinka iso osa lenkistä osuu pimeään ja paljonko siitä on valaistu. Tuuli vaikuttaa ajoaikaan, joten Polku hakee ennusteen uudelleen, kun ajat muuttuvat.

![Sääkortti maastopyörälenkin vieressä Polun kartalla: pilvet, tuuli ja sadekuuro yhtenä kuvana lenkin mäkien päällä ja lämpötilat sen alla.](mtb-weather.webp)

## Kartta ja reitti mukaan metsään
Tallenna reitin ympäristö offline-kartaksi ennen lähtöä, niin polut ja maasto näkyvät puhelimessa ilman verkkoakin. Samalla tallentuvat reititystiedot, joten voit laskea metsässä uuden reitin, jos päätät kääntyä aikaisemmin kotiin. Reitin saa myös kelloon tai pyörätietokoneeseen, ja Garminiin, Suuntoon ja Wahooseen lähtevät mukaan käännökset.

[Näin nopea reititys toimii](/fi/reititys/) · [Tutustu kaikkiin Polun ominaisuuksiin](/fi/ominaisuudet/)
