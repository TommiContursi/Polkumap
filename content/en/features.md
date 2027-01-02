---
title: "Features, maps and route planning | Polku"
description: "Explore Polku's route generator, elevation profiles and offline maps. Find new trails with Strava or Garmin and check wind and waves along a paddling route."
translationKey: "features"
layout: "features"
kind: "Features"
h1: "Polku features"
lede: "Plan a ride, hike or paddle on the same map. Compare routes, check the weather on the elevation profile and download the map with routing data for offline use. Every feature is free to use without an account."
hero:
  shot: "weather.webp"
  alt: "A gravel ride from Savonlinna to Punkaharju on Polku’s map. The weather card has the day as one picture over the route’s hills, with the clouds, the wind and a shower at the times you’d be there."
guides: ["/guides/plan-a-route", "/guides/route-generator", "/guides/route-weather", "/guides/offline-maps", "/guides/new-trails", "/guides/paddling-route", "/guides/living-earth", "/guides/nautical-charts", "/guides/weather-map"]
topicsLabel: "Topics"
topics: [maps, planning, suggestions, weather, water, alerts, offline, transport, following, places, winter, files, light]
end: "Plan your first route"
---

## Route generator for cycling, running and hiking {#three-good-loops-wherever-you-start}

Choose **Suggest routes**, mark a starting point and select a sport and a target distance or duration. You can include a place you want to visit or choose which direction to head in. On a bike you can even ask to ride into the wind on the way out.

Polku can calculate hundreds or thousands of routes on your device using roads and trails from OpenStreetMap. It favours trails for mountain biking and trail running, unpaved roads for gravel rides and paved roads for road cycling. It checks how close each route comes to your target and how much ground you'd cover twice, then picks the three distinct routes that best match your preferences.

Tap **Compare** to see all three elevation profiles on the same scale. On a mountain bike ride you can check how much of each route is at the highest difficulty grade. Drag a route onto a different trail and the distance, time and ascent update together. [See how to keep a favourite and generate alternatives.](/en/guides/route-generator/)

{{< shot src="roundtrip.webp" alt="Three suggested mountain bike routes on Polku's map. The list beside them has the length, time, climbing and a small profile of each." >}}

## Route weather on the elevation profile and the best time to leave {#the-weather-where-youll-be-by-then}

Polku estimates when you'll reach each part of your route and checks the forecast for that place and time. If a headwind slows you down, Polku updates your arrival times and checks the forecast again.

Tap **Leave now** on the route card to see rain, wind and nightfall above the elevation profile. Drag the timeline to compare departure times or reverse the route to see how many kilometres you'd ride into the wind in each direction.

Polku recommends a departure time for the day, ruling out times that would put you in a forecast thunderstorm or an area under a severe weather warning. The forecast extends up to {forecast_days} days ahead, with greater uncertainty beyond the first three days. [Compare departure times in the route weather guide.](/en/guides/route-weather/)

{{< shot src="weather.webp" alt="A gravel ride from Savonlinna to Punkaharju on Polku's map. The weather card has the day as one picture over the route's hills, with the clouds, the wind and a shower at the times you'd be there." >}}

## Strava and Garmin activity history, new trails and climb times {#the-trails-i-havent-been-on-yet}

Import your activity history from Strava or Garmin as a single ZIP file. Roads and trails appear brighter on the map the more often you've used them.

Select **New to me** in the route generator to favour roads and trails you haven't tried. You can decide how far you're willing to go out of your way, and each suggestion shows the percentage of the route that would be new to you.

Polku recognises familiar climbs even on a new route. If you've ridden the same climb before, the elevation profile shows your best and typical times for that sport. You can also use your pace from a previous outing to estimate how long a new route will take.

Polku stores and processes your history on your device. Import tests so far have used sample files with up to {history_test} activities. [Import your Strava or Garmin history.](/en/guides/new-trails/)

## Paddling routes, shallow water and wave heights {#what-will-the-waves-be-like-when-i-get-there}

On lakes and among islands, Polku estimates wave heights at intervals of a hundred metres along your route. It measures the stretch of open water in different directions up to {waves_open_water_km} kilometres away, then checks the wind direction and speed forecast for the time you expect to get there. Warning thresholds differ for sea kayaks, canoes and paddleboards. On open water in the Baltic and much of Europe, Polku uses marine forecasts that include swell.

The routing engine takes mapped rocks and shoals into account. In Finland it can also route you around submerged rocks where a short detour is possible. At a dam it looks for a portage along nearby paths and quiet roads. Polku does not account for tides or currents and is no substitute for an official nautical chart. [Plan a paddling route step by step.](/en/guides/paddling-route/)

{{< shot src="water.webp" alt="A paddling route on Polku's map from Kaivopuisto to Suomenlinna, straight across the fairway between the islands." >}}

## Travel time map for running and cycling {#two-hours-to-spare-and-no-plan}

Open **How far can I go?** and set a one-way travel time, a round-trip duration or a specific time to be back. The travel time map highlights the roads and trails within reach. Tap a trail to plan a route that takes you there.

Polku calculates travel times on your device using your pace, sport and route style, the gradient and surface, and in winter the snow conditions at the start. The estimate excludes wind and stops. Routes avoid ferries. [Compare the trails within reach on runs of different lengths.](/en/#reach-h)

## Mountain bike trail grades and uphill difficulty {#could-i-ride-up-that}

Technical difficulty describes obstacles such as rocks and roots. The uphill grade tells you how demanding the trail is to ride in the climbing direction. Where OpenStreetMap has no uphill grade, Polku estimates one from elevation data, the trail surface and the technical grade. Sampling elevation every few metres helps distinguish a short, steep ramp from a gradual climb. Select **Uphill** under **Trail colours** in Layers.

In Finland your device compares trails on the National Land Survey map with OpenStreetMap. Zoom in to see trails that only appear on the national map as thin dashed lines. You can draw a route along them by hand. Automatic routing leaves them out. [Explore the mountain bike trail map.](/en/mtb-map/)

{{< shot src="uphill.webp" alt="Trails on a forest hill in 3D on Polku's map, coloured by how hard they are to climb on a bike." >}}

## National topographic maps

Polku has {base_maps} base maps. Use the [trail map](/en/trail-map/) to check the surface, width and difficulty of individual paths. Choose **National map** along the French and Swiss border to see both countries’ maps side by side. [Check coverage and offline availability.](/en/guides/topographic-maps/)

{{< shot src="country-maps.webp" alt="Four official topographic maps in 3D, one after another: France, Norway, the United States and Finland." >}}

## Living Earth and the globe

Choose **Living Earth** in **Layers**. Zoom out to see where the sun is setting and where the clouds are clearing. Spin the globe and zoom straight in on a mountain. You can keep snow cover, clouds and rain visible even if you switch to a different base map. [Explore the globe and try a 3D flyover.](/en/guides/living-earth/)

{{< shot src="earth-layers.webp" alt="The same globe four times. First the night goes, then the clouds and finally the snow, leaving plain aerial imagery." >}}

## Nautical charts and lake depths

On Polku’s [nautical chart](/en/guides/nautical-charts/) shallow water is blue and deep water is white. In Finland and Ontario, Canada, you can highlight lake shallows with stripes and dots. Zoom in along the Finnish coast to read depths directly on the contour lines. If you prefer the official chart, choose **Traficom chart**.

{{< shot src="suomenlinna-maps.webp" alt="The sea off Helsinki from the same angle, first on Polku Topo with its depths and then on Traficom’s nautical chart." >}}

## Worldwide weather map, terrain shadows and light pollution {#a-map-you-can-just-look-at}

Open the [weather map](/en/guides/weather-map/) to see how rain, wind and cloud cover change over the next {timeline_h} hours worldwide. At sea it also shows wave height, currents and water temperature. Shadows cast by hills, trees and buildings move with the time of day, so you can check when a campsite will fall into the shade.

{{< shot src="weather-globe.webp" alt="A globe that changes between rain, wind and temperature over Europe and the Atlantic." >}}

Turn on **Dark sky** and press and hold a location on the map. Polku uses satellite measurements of light pollution to estimate how many stars you could see on a clear, moonless night. The estimate is about {stars_helsinki} in central Helsinki and nearly {stars_lapland} in the wilderness of eastern Lapland. Add the cloud forecast to find places where the sky should be dark and clear at the time you choose.

## 3D route flyover and elevation profile {#fly-your-route-before-you-go}

Select **Fly** to preview a route over aerial imagery in 3D. You can colour the route by gradient or technical difficulty. Nearby peaks, villages and lakes appear by name as you travel along the route.

Select a climb on the elevation profile to jump straight to that stretch. Pause anywhere to see your estimated arrival time and the forecast for that point on the route. [Preview the trail up Saana in 3D.](/en/#fly-h)

## Multi-sport routes, daily distances and overnight stops {#by-bike-to-the-shore-by-kayak-to-the-island}

Combine cycling, paddling and running in one route. Polku uses a different pace for each sport and allows time to switch between them. If you leave your bike or kayak along the way, Polku flags a route that would leave it behind.

When a day on land exceeds twelve hours, Polku can suggest overnight stops. It splits the route into days of up to about eight hours and looks for shelters, huts or campsites at suitable intervals. You can check the distance, ascent and forecast separately for each day. [Explore a multi-sport route in the Swiss Alps.](/en/#trip-h)

{{< shot src="multisport.webp" phone=true alt="A ride, a paddle and a run as one route on a phone, with the change from the bike to the kayak in the list." >}}

## Live train maps and return journeys in Finland and Norway {#how-do-i-get-back-from-there}

Tap a station along your route in Finland or Norway. Polku estimates when you'll get there and finds the first direct train back towards your starting point after you arrive. You can track trains and check delays on the map. In Finland, Polku shows trains with a delay of {trains_delay_s} seconds so it can draw their movement between measured positions.

In Finland you also get bus and tram timetables with your offline maps. The nationwide timetable takes up about {bus_timetables_mb} MB. Departures at each stop are scheduled times. Train information requires an internet connection.

## Route alerts, seasonal closures and turn directions {#what-might-i-run-into-on-the-way}

Polku checks for more than {alert_kinds} types of alerts and notices. It compares the affected areas and times with your route, sport and estimated arrival times. Road closures, seasonal restrictions during nesting season and thunderstorm warnings appear on the map. In winter Polku checks whether your route crosses or passes below slopes identified in an avalanche bulletin. If a source is unavailable, you can see which checks could not be completed.

Tap **Go** to see your next turn and an arrival time that updates as you travel. Keep your screen on so the browser can access your location. **Where you are · 112** shows your coordinates even offline and the nearest road Polku knows a car can reach.

{{< shot src="alerts.webp" alt="A mountain bike route on Polku's map with its alerts listed beside it, each of them marked on the route." >}}

## Offline routing and route updates on a phone {#a-route-that-keeps-up-with-your-finger}

Polku recalculates the route while you drag it. On a Samsung Galaxy S26 Ultra, a mountain bike route typically updated in {phone_drag_jkl_lo}–{phone_drag_jkl_hi} milliseconds in Jyväskylä and {phone_drag_hki} milliseconds in Helsinki once the local routing data was ready. BRouter, the open source engine behind land routing in Polku, took {phone_brouter_jkl_lo}–{phone_brouter_jkl_hi} and {phone_brouter_hki_lo}–{phone_brouter_hki_hi} milliseconds respectively on the same phone.

The route generator uses that speed to compare hundreds or thousands of routes on your phone. Download the map and routing data in advance to plan a new route without a signal. [See how routing speed was measured.](/en/routing/)

## Print a topographic map or save your route as a PDF

Choose an area, a base map and the layers you need. [Print the map](/en/guides/print-a-map/) on one sheet or spread the same area across four or nine sheets. For a route, Polku works out the number of sheets at your chosen scale. Include your notes, turn directions and the elevation profile.

## Shorten a route to fit your return time

Tap your arrival time and set an earlier return. **Fit to your time** shows where to turn off and which waypoints you would skip. On day trips you can also [shorten your route while following it](/en/guides/plan-a-route/).
