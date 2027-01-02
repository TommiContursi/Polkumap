---
title: "Maastopyöräilyreitit ja MTB-kartta | Polku"
description: "Ilmainen maastopyöräilykartta: polut väritettynä S-luokan ja ylämäen vaikeuden mukaan, MTB-reititys, lenkkigeneraattori, reitin sää ja offline-kartat."
translationKey: "sport-mtb"
layout: "sport"
open: "/?sport=mtb"
kind: "Maastopyöräily"
field: true
h1: "Maasto­pyöräily­reitit kartalla"
lede: "Polun maastopyöräilykartalla näet erikseen, kuinka tekninen polku on ja kuinka vaikea se on ajaa ylämäkeen. Kun vertailet lenkkejä, voit katsoa myös, onko vaikeinta polkua muutama metri vai puolet matkasta."
end: "Mistä tänään ajetaan?"
guides: ["/oppaat/reittigeneraattori", "/oppaat/reitin-suunnittelu", "/oppaat/offline-kartta"]
---

## Maastopyöräpolkujen värit ja vaikeusluokat
Avaa **Valitse laji** ja valitse **MTB**. Lähennä karttaa, kunnes näet polkujen vieressä myös niiden vaikeusluokat. Turkoosi S0− on hyvin helppo polku, ja siitä asteikko jatkuu teknisimpiin S6-polkuihin asti. Valkoinen reuna kertoo, että vaikeusluokka puuttuu. Valkoreunainen polku voi siis olla ihan mitä tahansa.

Napauta polkua, niin näet koko polun korkeusprofiilin, pinnan ja leveyden sekä sen, miten jyrkkä se on juuri siinä kohdassa ja kuinka hyvin polku erottuu maastosta. Vaikeusluokat ja muut polkujen tiedot tulevat OpenStreetMapista. Jos jokin tieto puuttuu, kortista pääsee myös lisäämään sen.

![Kaupin eritasoisia maastopyöräpolkuja Tampereella.](trails.webp)

## Mitä S0, S1, S2 ja S3 tarkoittavat maastopyöräilyssä?
Oletetaan, että ajat tasaista rantapolkua. Ensin vastaan tulee muutama juuri, vähän myöhemmin kokonainen kivikko. Kartalla polun väri voi vaihtua monta kertaa, vaikka korkeuseroa ei olisi juuri lainkaan. S-kirjaimen perässä oleva luku kuvaa sitä, kuinka paljon ajotaitoa kyseinen pätkä vaatii.

- **S0** on yleensä kovapohjaista polkua, jolla on loivia mutkia ja vähän esteitä.
- **S1** voi tarkoittaa esimerkiksi pieniä juuria, kiviä tai irtosoraa.
- **S2**-polulla vastaan voi tulla jo sen verran isoja kiviä ja juurakoita, että ajolinjaa pitää miettiä.
- **S3** voi olla yhtä kivikkoa, korkeita portaita ja jyrkkiä mutkia. S4–S6 ovat vielä vaativampia.

Pitkä S0-nousu voi viedä jaloista kaiken puhdin ja lyhyt S3-pätkä mennä mukavasti taluttaen. Katso siis myös, kuinka pitkä matka vaikeaa polkua on ja mihin kohtaan lenkkiä se osuu. [Katso, miten polut luokitellaan OpenStreetMapissa](https://wiki.openstreetmap.org/wiki/Key:mtb:scale).

## Kumpaan suuntaan mäki nousee?
S-luokasta ei vielä näe, onko samaa polkua mahdollista ajaa ylämäkeen. Siksi ylämäelle on oma asteikkonsa ↑S0–↑S5. Mitä suurempi luku nuolen vieressä on, sitä hankalampi polkua on ajaa ylös. Valitse **Polkujen värit** -kohdasta **Nousu** tai **Molemmat**, niin nuolet näyttävät, kumpaan suuntaan polku nousee.

Jos nousun vaikeus on merkitty OpenStreetMapiin, Polku näyttää sen. Muuten se arvioi nousua lyhyissä pätkissä korkeusmallin perusteella. Samalla jyrkkyydellä irtosora tai tekninen polku voi nostaa vaikeusluokkaa.

Finale Liguren kartalla väri kertoo aluksi polun teknisen vaikeuden. Kun väritys vaihtuu, katso samoja polkuja uudelleen. Nyt väri kertoo, kuinka vaikea polku on ajaa ylöspäin. Voit [kokeilla samaa Tampereen Kaupissa](/fi/tampere/).

{{< shot src="mtb-colours.webp" alt="Finale Liguren maastopyöräpolut 3D-kartalla, ensin teknisen vaikeuden ja sitten nousun vaikeuden mukaan väritettyinä." >}}

Laajavuoressa näkyvät myös nuolet, jotka osoittavat ylämäen suuntaan.

![Nousun vaikeus ja ajosuunta Laajavuoren poluilla Jyväskylässä.](uphill.webp)

## Kuinka jyrkkä alamäki on?
Avaa valmiin reitin korkeusprofiili, paina **Väritys** ja valitse **Jyrkkyys**. Alamäet näkyvät neljänä sinisen sävynä. Mitä tummempi sininen, sitä jyrkemmin polku laskee. Tummimmassa kohdassa jyrkkyyttä on vähintään {descent_steepest_pct} prosenttia.

![Alamäki Kronplatzin huipulta Bruneckiin Polun korkeusprofiilissa, jyrkkyys sinisen sävyinä.](descent.webp)

Kuvan reitti lähtee Kronplatzin huipulta Dolomiiteilla ja päättyy Bruneckiin. Matkaa on {descent_km} kilometriä ja korkeutta laskeudutaan {descent_m} metriä. Tästä matkasta {steep_descent_m} metriä on vähintään {descent_steepest_pct} prosentin alamäkeä. Profiilin alla näkyy jokaisen jyrkkyysluokan pituus. Paina **Kartalla**, niin samat värit tulevat myös reittiviivaan.

## Sujuvaa polkua vai kunnon kivikkoa?
Valitse **Piirrä reitti** ja napauta kartalta lähtöpaikkaa ja määränpäätä. Avaa **Reittityyli** ja kokeile vuorotellen, mitä **Sujuvat polut** ja **Tekninen** ehdottavat samalle välille. Näet heti, mitä kautta ajaisit ja paljonko matka ja nousumetrit muuttuisivat. Polku ottaa huomioon myös polkujen pinnan ja vaikeusluokan.

- **Tasapainoinen** suosii polkuja ja välttää teknisimpiä osuuksia
- **Sujuvat polut** lisää polkuja ja pitää ne edelleen helppoina ajaa
- **Tekninen** laittaa polut etusijalle, myös kivikkoiset ja vaikeat
- **Helppo** välttää nousuja ja mahdollisuuksien mukaan pääteitä
- **Teitä polulle** ohjaa siirtymät teille ja pyöräteille

![Reittityyli ja maaston valinnat maastopyöräilyssä.](plan-style.webp "phone")

Tyylin voi valita koko reitille tai vain yhdelle osuudelle. Voit siis ajaa siirtymän asfalttia pitkin ja vaihtaa teknisille poluille vasta metsän reunassa. **Hienosäädä**-kohdassa voit vielä välttää huonosti erottuvia polkuja ja kartalle merkittyjä kaatuneita puita, rajata polkujen vaikeutta ja päättää, saako reitti käyttää lauttaa.

Jos lähtöpaikalla on satanut reilusti viimeisen vuorokauden aikana, Polku pyrkii kiertämään helposti mutaantuvat polut ja liukkaat juurakot. Yksityisiksi merkityt tiet voit sallia erikseen. Jos tiedät jo tarkalleen, mitä polkuja haluat ajaa, valitse **Jäljitä** ja piirrä reitti sormella.

## Merkityt MTB-reitit ja muut karttatasot
Osa tasoista on valmiiksi päällä, kun lajina on maastopyöräily. Loput löytyvät kohdasta **Tasot**. Linkit avaavat kartan niin, että taso on jo päällä.

- **Polkujen tiedot** näyttää kapeat, huonosti erottuvat, umpeen kasvaneet ja märät polut sekä kaatuneet puut, kahluupaikat, aidat ja portit. Päällä valmiiksi.
- [**Kulkurajoitukset**](https://polkumap.com/?sport=mtb&layers=access&lang=fi) merkitsee punaisella väylät, joilla pyöräily on kielletty. Portin väristä näkee, kuka siitä saa kulkea.
- [**Viralliset reitit**](https://polkumap.com/?sport=mtb&layers=lipasRoutes&lang=fi) tuo kartalle Suomen LIPAS-rekisterin maastopyöräreitit ja Sveitsissä maan omat merkityt MTB-reitit.
- [**Merkityt MTB-reitit**](https://polkumap.com/?sport=mtb&layers=wmtMtb&lang=fi) näyttää OpenStreetMapiin merkityt reitit muualla maailmassa.
- [**Rinteen jyrkkyys**](https://polkumap.com/?sport=mtb&layers=slope&lang=fi) värittää vähintään {slope_deg} asteen rinteet. Vuoristossa siitä näkee nopeasti, millaisen rinteen poikki polku kulkee.
- [**Valaistut reitit**](https://polkumap.com/?sport=mtb&layers=lit&lang=fi) auttaa löytämään iltalenkille väylät, joilla on valot.
- **Talvikartta** kertoo lumen aikaan, mitkä väylät aurataan ja mitkä avautuvat todennäköisesti ensimmäisinä.

Pohjakartan voi vaihtaa maaston mukaan. Suomessa Maanmittauslaitoksen maastokartta näyttää suot, kalliot ja jyrkänteet, ja ilmakuvasta erottuvat hakkuuaukeat ja avokalliot. Kolmiulotteisella kartalla taas hahmottaa parhaiten, mihin suuntaan rinteet laskevat.

## Miten saan kartan mukaan metsään?
Jos polun poikki on kaatunut puu, kiertotie saattaa viedä yllättävän kauas alkuperäiseltä reitiltä. Avaa valmis reitti ja paina **Offline**. Valitse, kuinka leveältä alueelta haluat tallentaa kartan reitin molemmin puolin. Näet latauksen koon ennen kuin aloitat.

![Reitin ympäriltä tallennettavan alueen leveyden valinta.](off-save.webp "phone")

Valitse **Kokeile ilman verkkoa** ja vedä reitti viereiselle polulle. Jos kiertotie jää kartan ulkopuolelle, [lataa laajempi alue reititystietoineen](/fi/oppaat/offline-kartta/).

Jos seuraat reittiä mieluummin kellolla tai pyörätietokoneella, valitse **Kelloon** ja oma laitteesi. Garminiin, Suuntoon ja Wahooseen saat mukaan myös käännökset.

## Polkukartta mukaan maastopyörälenkille

Jos samalla rinteellä risteilee paljon polkuja, rajaa kartta ensin siihen kohtaan ja valitse **Tulosta kartta**. Voit tulostaa risteykset tarkemmassa mittakaavassa kuin koko lenkin. Kun jätät korkeusprofiilin ja käännöslistan pois reitin tulosteesta, itse kartalle jää enemmän tilaa. [Tulosta polkukartta tai tallenna se PDF-tiedostoksi](/fi/oppaat/kartan-tulostus/).
