---
title: "Mountain bike trail map and MTB route planner | Polku"
description: "Plan a mountain bike ride for free. Check MTB trail grades and uphill difficulty, compare three suggested rides and save your trail map offline."
translationKey: "sport-mtb"
layout: "sport"
open: "/?sport=mtb"
kind: "MTB route planner"
field: true
h1: "Mountain bike trails by difficulty"
lede: "Check the technical grade of a trail and how hard it is to ride uphill. When you compare rides, Polku shows how much of each ride is on the hardest grade and where those stretches are on the map."
end: "Where will you ride today?"
guides: ["/guides/route-generator", "/guides/plan-a-route", "/guides/offline-maps"]
---

## What do the trail colours mean?
Tap **Choose a sport** and select **MTB**. Zoom in until you can read the grade beside each coloured trail. Turquoise S0− is a very easy path, and the scale goes on to S6, the most technical there is. A white edge means nobody has graded that trail yet, so it could be anything.

Tap a trail to see its whole elevation profile, its surface and width, how steep it is right where you tapped and how clearly it shows on the ground. The grades and other trail details come from OpenStreetMap. When something is missing, the same card takes you to where you can add it.

![Trail grades in Kauppi, Tampere, Finland.](trails.webp)

## What do MTB trail grades S0, S1, S2 and S3 mean?
Imagine following a flat trail along a lake. A few roots stick out at first. Round the bend there are rocks as far as you can see. The colour on the map can change several times while the elevation barely changes at all. The S grade tells you how much bike handling skill a section calls for.

- **S0** usually means a firm surface, gentle bends and few obstacles.
- **S1** might have small roots, stones or loose gravel.
- **S2** can have rocks and roots big enough to make you pick a line through them.
- **S3** can mean sustained rock gardens, high steps and tight, steep turns. S4 to S6 are more demanding still.

A long S0 climb can empty your legs. A short S3 section might mean getting off for a few steps. Check how much of the ride is at that grade and where it comes up. [See how OpenStreetMap contributors grade trails](https://wiki.openstreetmap.org/wiki/Key:mtb:scale).

## Which way is uphill?
The S grade doesn’t tell you whether the same trail can be ridden uphill. Uphill grades run from ↑S0 to ↑S5. The higher the number beside the arrow, the harder it is to ride up. Under **Trail colours**, choose **Uphill** or **Both**, and arrows show which way the trail climbs.

If someone has graded the climb in OpenStreetMap, Polku uses that grade. Otherwise it estimates the gradient along short sections of the trail. Loose ground and technical features can make two equally steep climbs quite different to ride.

Watch the trails above Finale Ligure as the colours change. The first view shows technical grades. The second shows how hard each trail is to ride uphill. You can also [compare MTB trails in Tampere, Finland](/en/tampere/).

{{< shot src="mtb-colours.webp" alt="Mountain bike trails at Finale Ligure on the 3D map, coloured first by technical difficulty and then by uphill difficulty." >}}

At Laajavuori in Finland you can also see the arrows that point uphill.

![Arrows and climbing grades on Laajavuori in Jyväskylä, Finland.](uphill.webp)

## How steep is the descent?
Open the elevation profile of a finished route, tap **Colour by** and choose **Gradient**. Descents come in four shades of blue, and the darker the blue, the steeper the trail drops. The darkest means a gradient of {descent_steepest_pct}% or more.

![The descent from Kronplatz to Bruneck on Polku’s elevation profile, its steepness in shades of blue.](descent.webp)

This ride starts at the top of Kronplatz in the Dolomites and ends in Bruneck. It’s {descent_km} km long and drops {descent_m} metres. For {steep_descent_m} metres of that ride, the gradient is at least {descent_steepest_pct}% downhill. The key below the profile gives the distance in each gradient band. Tap **On map** to give the route line the same colours.

## Flowing singletrack or a rock garden?
Tap **Draw route** and pick a start and finish on the map. Open **Route style** and switch between **Flowy trails** and **Technical** for the same two points. You’ll see the route change straight away, along with the distance and total ascent. Polku weighs up trail grades, surfaces and climbing as it picks a way between the points.

- **Balanced** favours trails but avoids the most technical sections
- **Flowy trails** adds more trails and still keeps most of them easy to ride
- **Technical** puts trails first, rough and difficult ones too
- **Smooth & easy** avoids climbs, and main roads where it can
- **Roads to the trail** gets you there on roads and cycle paths

![Route styles and terrain preferences for mountain biking.](plan-style.webp "phone")

You can set a style for the whole route or for a single stretch, so you can ride out on tarmac and switch to technical trails at the edge of the forest. **Fine-tune** lets you keep off faint trails and fallen trees, limit how technical the trails may be and decide whether the route may use a ferry.

After heavy rain near the start in the past day, Polku tries to avoid trails prone to mud and slippery roots. It avoids roads marked private unless you allow them. Know exactly which trail you want? Choose **Trace** and draw along it with your finger.

## Waymarked MTB routes and other layers
Some of these are on from the start when mountain biking is your sport. The rest are in **Layers**. Each link opens the map with that layer already on.

- **Trail details** shows narrow, faint, overgrown and wet trails, as well as fallen trees, fords, fences and gates. On from the start.
- [**Access restrictions**](https://polkumap.com/?sport=mtb&layers=access&lang=en) marks in red where bikes aren’t allowed. A gate’s colour tells you who may pass.
- [**Official routes**](https://polkumap.com/?sport=mtb&layers=lipasRoutes&lang=en) brings in Switzerland’s signed MTB routes, and in Finland those in the national LIPAS register.
- [**Waymarked MTB routes**](https://polkumap.com/?sport=mtb&layers=wmtMtb&lang=en) shows the signposted routes mapped in OpenStreetMap everywhere else.
- [**Slope**](https://polkumap.com/?sport=mtb&layers=slope&lang=en) colours slopes of {slope_deg} degrees or more. In the mountains it shows at a glance what kind of hillside a trail crosses.
- [**Lit ways**](https://polkumap.com/?sport=mtb&layers=lit&lang=en) helps you find the ways with lights for an evening ride.
- **Winter map** shows, when there’s snow, which ways are ploughed and which are likely to open first.

You can change the base map to suit the terrain. Many countries have their own official topographic map in Polku, which often shows rock, bogs and cliffs in more detail. Clearings and bare rock stand out on the aerial photos, and the 3D map is the easiest way to see how the hillsides fall.

## Can I change my route offline?
A fallen tree can send you quite a way off your planned route. Open the finished ride and tap **Offline**. Choose how much of the map to save on either side of the route. Polku shows the download size before you start.

![Choosing how much of the map to save on either side of a ride.](off-save.webp "phone")

Tap **Preview offline** and drag the route onto a nearby trail. If the detour takes you off the saved map, [download a larger area with routing data](/en/guides/offline-maps/).

To follow the ride on a watch or bike computer, tap **Watch** and choose your device. Turn directions are included for Garmin, Suunto and Wahoo.

## Print a mountain bike trail map

For a hillside with a web of intersecting trails, zoom in on the junctions and choose **Print the map**. You can print them in more detail than the rest of the ride. On the route sheets, turn off **Profile and list** to give the map more room. [Print a trail map or save a PDF](/en/guides/print-a-map/).
