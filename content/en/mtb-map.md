---
title: "Mountain bike trail map and MTB route planning | Polku"
description: "A free mountain bike map: trails coloured by S grade and climbing difficulty, MTB routing, a loop generator, weather along the ride and offline maps."
translationKey: "sport-mtb"
layout: "sport"
open: "/?sport=mtb"
kind: "Mountain biking"
h1: "Mountain bike trail map and MTB route planning"
lede: "Find trails by technical and uphill difficulty, see their surfaces and other mapped characteristics, and generate rides that match the terrain you enjoy. Polku evaluates many routes to find the best alternatives, then shows the climbs, surfaces, difficulty and weather along each one."
hero:
  shot: "trails.webp"
  alt: "Trails on Polku’s map coloured by mountain biking difficulty."
scene: "bike"
example: "/en/features/#could-i-ride-up-that"
exampleTitle: "How hard is the climb?"
end: "Find your next trail"
guides: ["/guides/route-generator", "/guides/plan-a-route", "/guides/offline-maps"]
---

## See how hard a trail is by its colour
Choose mountain biking as your sport and the trails take on the colour of their grade. Turquoise S0− is a very easy path, and the scale goes on to S6, the most technical there is. Zoom in and the grade is written beside the trail too. A white edge means nobody has graded that trail yet, so it could be anything.

Tap a trail to see its whole elevation profile, its surface and width, how steep it is right where you tapped and how clearly it shows on the ground. The grades and other trail details come from OpenStreetMap. When something is missing, the same card takes you to where you can add it.

## Find out whether you could ride up it
The S grade doesn’t tell you whether the same trail can be ridden uphill. Polku therefore estimates climbing difficulty as well, from ↑S0 to ↑S5. Under **Trail colours**, choose **Uphill** or **Both**, and arrows show which way the trail climbs.

![Climbing difficulty on Polku’s 3D map: the colours show how hard each trail is to ride up, and the arrows point uphill.](uphill.webp)

In the background, Polku reads the elevation model along the trail, smooths the heights and grades it in short sections by gradient. Loose surfaces and technical trails raise the grade. If somebody has recorded the uphill grade in OpenStreetMap, Polku uses that instead.

## Map layers that help on a mountain bike
Some of these are on from the start when mountain biking is your sport. The rest are in **Layers**. Each link opens the map with that layer already on.

- **Trail details** shows narrow, faint, overgrown and wet trails, as well as fallen trees, fords, fences and gates. On from the start.
- [**Access restrictions**](https://polkumap.com/?sport=mtb&layers=access&lang=en) marks in red where bikes aren’t allowed. A gate’s colour tells you who may pass.
- [**Official routes**](https://polkumap.com/?sport=mtb&layers=lipasRoutes&lang=en) brings in Switzerland’s signed MTB routes, and in Finland those in the national LIPAS register.
- [**Waymarked MTB routes**](https://polkumap.com/?sport=mtb&layers=wmtMtb&lang=en) shows the signposted routes mapped in OpenStreetMap everywhere else.
- [**Slope**](https://polkumap.com/?sport=mtb&layers=slope&lang=en) colours ground steeper than {slope_deg} degrees. In the mountains it shows at a glance what kind of hillside a trail crosses.
- [**Lit ways**](https://polkumap.com/?sport=mtb&layers=lit&lang=en) helps you find the ways with lights for an evening ride.
- **Winter map** shows, when there’s snow, which ways are ploughed and which are likely to open first.

You can change the base map to suit the terrain. Many countries have their own official topographic map in Polku, which often shows rock, bogs and cliffs in more detail. Clearings and bare rock stand out on the aerial photos, and the 3D map is the easiest way to see how the hillsides fall.

## How does Polku choose the trails for a route?
When you put two points on the map, the router doesn’t look for the shortest way but for the one that suits a mountain bike best. For every stretch it weighs whether it’s a trail or a road, what the surface is like, how hard the trail is and how much climbing there is. The route style tells it what matters to you:

- **Balanced** takes trails on the way, few of them technical
- **Flowy trails** adds more trails and still keeps most of them easy to ride
- **Technical** puts trails first, rough and difficult ones too
- **Smooth & easy** avoids climbs, and main roads where it can
- **Roads to the trail** gets you there on roads and cycle paths

You can set a style for the whole route or for a single stretch, so you can ride out on tarmac and switch to technical trails at the edge of the forest. **Fine-tune** lets you keep off faint trails and fallen trees, limit how technical the trails may be and decide whether the route may use a ferry.

Rain matters too. If at least three millimetres have fallen at the start in the last 24 hours, Polku begins to go round muddy trails and wet roots. It keeps off ways marked private unless you allow them. And if you know exactly which trails you want, choose **Trace** and draw along them with a finger.

## Let Polku suggest a loop
In a new place it’s hard to know where to begin. Give the route generator a start, a distance or a time and, if you like, a direction, and you get three different loops. On a mountain bike Polku favours loops with plenty of trail, and turns down those that ride the same stretch back and forth or run into a dead end.

![Three mountain bike loops from the same start on Polku’s map, with their lengths, climbs and difficulty beside them.](roundtrip.webp)

Comparing them begins with the hardest trail. You see how much there is of each grade and where it is, and you’re told about places where you’d probably have to walk the bike. Drag a suggestion on the map to include a trail you don’t want to miss. Once you’ve added your Strava or Garmin history, you can also ask for loops on trails you haven’t ridden yet.

## What to look at before you go
You can colour the elevation profile by gradient, trail difficulty, climbing difficulty, surface or width. Slide a finger along it and the same spot shows on the map. **Alerts** gathers the surprises on the way: fallen trees, steep climbs and descents, gates, fords and stretches where bikes aren’t allowed. Many of them have an **Avoid it** button that plans the way round for you.

![The alerts of a mountain bike route on Polku’s map: a list of what’s on the way, each marked on the route.](alerts.webp)

The weather is worked out for where you’ll be at each moment. You see the wind, the temperature and the rain at every point of the ride up to {forecast_days} days ahead, and how much of it falls after dark and how much of that is lit. The wind changes how long you take, so Polku reads the forecast again when the times change.

![The weather card beside a mountain bike ride on Polku’s map: the clouds, the wind and a shower in one picture over the ride’s hills, with the temperatures under it.](mtb-weather.webp)

## Take the map and the route with you
Save the area round your route for offline use before you leave, and the trails and the terrain are on your phone without a signal. The routing data is saved with them, so you can work out a new route in the forest if you decide to head home early. You can also send the route to your watch or bike computer. For Garmin, Suunto and Wahoo the turns go with it.

[How the routing got so fast](/en/routing/) · [Explore all Polku features](/en/features/)
