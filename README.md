[![Polku. One map for everything outdoors. A route through the Swiss Alps on four different maps.](assets/_p/img/share-en.jpg)](https://polkumap.com/)

<details>
<summary>Watch the 12-second map tour of the Swiss Alps</summary>

[![A route through the Swiss Alps on aerial imagery, terrain, slope and night maps.](.github/images/polku-en.gif)](https://polkumap.com/)

</details>

[**Open the map**](https://polkumap.com/) · [Explore Polku in English](https://polkumap.com/en/) · [Tutustu Polkuun suomeksi](https://polkumap.com/fi/)

# [Polku](https://polkumap.com/)

Polku is a free outdoor map and route planner that works worldwide in your browser without an account. I started building it because I wanted to plan my mountain bike rides, road rides, paddling trips and trail runs on the same map. This repository contains the [website](https://polkumap.com/en/), sport pages and guides in English and Finnish.

If you've got a couple of hours to spare, how much of that time could you spend on trails you've never ridden? Import your rides from Strava or Garmin and ask Polku to favour unfamiliar trails. Polku can [compare hundreds of alternatives on your phone](https://polkumap.com/en/routing/) and show you how much of each of the three suggested rides would be new to you. Your activity history stays on your device.

## Try the route planner

| [Compare the three best rides][ride] | [How far can I run and still get back?][run] |
| --- | --- |
| [![Three mountain bike routes above Finale Ligure, Italy][rides]][ride] | [![Trails within reach light up around Laajavuori in Jyväskylä, Finland][trails]][run] |
| Change the distance and see which three rides Polku picks from hundreds of possibilities in Finale Ligure, Italy. | Give yourself an extra half hour and see which trails light up in the hills around Jyväskylä, Finland. |

## Hiking trails, ski runs and depth contours

Select a picture to open the map there.

| [Check for trail closures][grindelwald] | [Compare ski runs][whistler] |
| --- | --- |
| [![Marked hiking trails in the Bernese Alps][swiss]][grindelwald] | [![Ski runs and lifts on both sides of the valley][canada]][whistler] |
| Explore the marked hiking trails around Grindelwald in the Swiss Alps. | See the runs by difficulty and find the lifts at Whistler Blackcomb, Canada. |

| [Read a nautical chart][sv] | [See beneath the surface][lake] |
| --- | --- |
| [![Depth contours and navigation marks among the islands of Lofoten][norway]][sv] | [![Depth contours on Canoe Lake in Algonquin Provincial Park][ontario]][lake] |
| Find the buoys and fairways among the islands off Svolvær in Norway. | Follow the depth contours on Canoe Lake in Algonquin Park, Canada. |

[ride]: https://polkumap.com/en/#loops-h
[run]: https://polkumap.com/en/#reach-h
[rides]: assets/_p/pull/loops-wide.webp
[trails]: assets/_p/pull/reach-wide.webp
[grindelwald]: https://polkumap.com/?sport=hike&layers=lipasRoutes#12.1/46.655/8.04/170/52
[whistler]: https://polkumap.com/?sport=hike&layers=pistes,huts#12.5/50.085/-122.92/150/58
[sv]: https://polkumap.com/?sport=paddle&layers=depthAreas,depthContours,nautical#12.1/68.226/14.585/-35/58
[lake]: https://polkumap.com/?sport=paddle&layers=depthContours#12.5/45.55/-78.715/20/52
[swiss]: assets/_p/shots/world-trails.webp
[canada]: assets/_p/shots/world-pistes.webp
[norway]: assets/_p/shots/world-lofoten.webp
[ontario]: assets/_p/shots/world-ontario.webp

[Map sources and credits](https://polkumap.com/en/credits/) · [Report a problem or suggest an idea](https://github.com/TommiContursi/Polkumap/issues/new/choose)

The code is under the [MIT licence](LICENSE), the words and pictures under
[CC BY 4.0](LICENSE-CONTENT.md); Poju and the Polku logo are outside both.

## What Polku does

<!-- features: made from data/features.json by node tools/check.mjs --readme; change that file, not this list -->

### Route generator for cycling, running and hiking

Choose a starting point, a sport and a distance or duration. For a mountain bike ride, you can ask for as much time on trails as possible. Polku can calculate thousands of rides on your phone, comparing ride time, the proportion on trails and how much ground you'd cover twice. It picks the three distinct routes that best match your preferences. Compare their elevation profiles side by side or drag any of the routes onto a trail you want to ride.

### Find new trails with your Strava or Garmin history

Import your activity history from Strava or Garmin to see the roads and trails you've covered over the years. You can use that history to plan your next ride or run, even if you start from the same place every day. Select New to me in the route generator and Polku looks for routes that take in as many unfamiliar trails as possible. Each suggestion shows what percentage of the route would be new to you. Your history stays on your device.

### Weather along your route and the best time to leave

Polku shows rain, cloud cover and wind above the elevation profile for the time you expect to reach each part of your route. If a headwind slows you down, Polku recalculates your arrival times and checks the forecast again. Compare departure times or reverse the route to see how much of the ride you'd spend cycling into the wind.

### Wave heights along your paddling route

Polku estimates wave heights along your route, even on lakes with no published wave forecast. It measures how far the wind can blow across open water and uses the wind speed and direction forecast for the time of each crossing. You can see which stretches are sheltered by islands and where you're exposed to waves. Warning thresholds depend on whether you're in a sea kayak, a canoe or on a paddleboard. Offshore, Polku uses marine forecasts where available.

### Travel time map for running and cycling

See which roads and trails you can reach at your own pace. Set a time limit for a one-way trip or a round trip, or enter the time you need to be back. Polku estimates travel times along the local roads and trails, taking your sport, the surface and the gradient into account. Tap a highlighted trail to plan a route there.

### 3D route flyover and elevation profile

Preview your route over aerial imagery draped across the terrain. Pick the steepest climb on the elevation profile to see where the trail crosses the hillside. Pause anywhere to check your estimated arrival time, the local forecast and the names of nearby peaks and lakes.

### Light pollution map and cloud forecast for stargazing

Polku uses satellite measurements of light pollution to estimate how many stars you could see on a clear, moonless night. The estimate ranges from about 200 in central Helsinki to nearly 4,000 in the wilderness of eastern Lapland. Add the cloud forecast to find places where the sky should be both dark and clear at the time you choose.

### Uphill difficulty on mountain bike trails

A technically easy trail can still be an exhausting climb. Polku samples elevation data every few metres and estimates gradients in short sections, combining that with surface and technical difficulty to estimate how hard a trail is to ride uphill, even if nobody has graded it. You can colour the map, your planned route and its elevation profile by climbing difficulty, technical difficulty and many other characteristics. To see the colours in the picture, open Layers and choose Uphill under Trail colours.

### Combining sports on a multi-day trip

Combine cycling, paddling and running in one trip. Polku uses your pace for each sport and allows time for breaks, overnight stops and changes of sport. It can suggest overnight stops on long routes over land and warn you if your plan would leave your bike or kayak behind.

### Route alerts, access restrictions and places to stop

Polku brings together more than 60 kinds of route alerts and information about services along the way. It checks for things such as thunderstorms, steep climbs, road closures, ferry disruptions, access restrictions and islands closed during nesting season, taking your location along the route, sport and estimated arrival time into account. It also shows where you could refill your water, stop at a shop or take a break at a shelter.

### Detailed terrain and trail maps

Colour trails by technical difficulty or uphill grade. Arrows point uphill. Switch to 3D to inspect the slope and see which hillsides are in the sun at the time you choose.

- **Living Earth and the interactive globe.** Zoom out until you can spin the globe and see where the sun is rising. Choose Living Earth and move the timeline forward to watch clouds cross the landscape and city lights appear after dark. You can also see where there’s snow on the ground.
- **MTB trail difficulty and uphill grades.** S0− is the easiest trail and S6 the hardest. Climbs have a scale of their own, from ↑S0 to ↑S5, so you can guess beforehand where you’ll be pushing the bike.
- **Trail surfaces, widths and obstacles.** Tap a trail to see how wide and how easy to follow it is, and whether it’s wet, overgrown or blocked by a fallen tree, as long as somebody has mapped it.
- **GPS location and follow mode.** Show my location finds you on the map and follows you as you go.
- **Official national topographic maps.** The National map selects official topographic maps in Austria, Canada, Czechia, Estonia, Finland, France, Germany, Japan, Liechtenstein, Norway, Spain, Switzerland, Taiwan and the United States, plus Queensland and Tasmania in Australia, French Guiana, and the overseas islands of France and the United States. USGS Topo covers all 50 states. Use Polku’s own layers on top.
- **Finnish National Land Survey topographic maps.** In Finland the map also has the National Land Survey’s bogs, rock, stones and buildings.
- **Trails missing from OpenStreetMap.** In Finland the map also shows, as thin dashed lines, trails that are in the National Land Survey’s data but not in OpenStreetMap. Routes don’t follow them.
- **Elevation contours and hillshading.** Hillshade and contour lines make the shape of the land easy to read, and when you zoom in the lines are 1 m apart.
- **Sun position and terrain shadows.** The map can show where hills, trees and buildings cast their shadows at each hour, which helps if you’d like to have your coffee break in the sun.
- **3D terrain maps.** The 3D button raises the hills, and the buildings stand up at their mapped or estimated heights. When you zoom all the way out, the map turns into a globe.
- **Street and trail lighting.** If you’re out after dark, you can see which streets and trails have lights, which don’t, and where nobody has mapped it.
- **Cycleway maps.** You can make the cycleways stand out from the other streets, and the line tells you whether they’re paved. Paths where bikes aren’t allowed are marked in red.
- **Hiking trail difficulty grades.** Tap a hiking trail to see its hiking grade, from T1 to T6, if somebody has mapped it.
- **Forests and wetlands.** In Finland, Sweden, Norway and Estonia the map can show whether a forest is coniferous, mixed or deciduous. In Finland it also tells the different kinds of bog apart.
- **Gates, fences and fords.** Gates, barriers, fences, fords and boardwalks are on the map too, and the colour of a gate tells you who can go through. A gate that’s locked for cars looks closed even if you can get through on foot or by bike, so tap it to see.
- **Property boundaries.** You can see where one property ends and the next begins in Finland, Norway, Austria, Czechia, Estonia, France and the Netherlands.
- **Aerial and satellite imagery.** Sometimes a photo tells you more than a map. You choose which names, roads, trails and borders are drawn on top of it, if any.
- **Slope gradient maps.** You can colour slopes of 30° or more anywhere in the world, so the steepest sides of a fell are easy to see in advance.
- **Place, trail and coordinate search.** You can look up places, lean-tos and huts, and in Finland also the official routes, 11 kinds from nature trails to ski tracks. Search finds Polku’s own map layers and settings too. You can also paste in coordinates, as degrees, UTM or MGRS, or a plus code.
- **United States map layers.** In the United States, Polku can also show the public lands and who looks after them, Forest Service trails with what you’re allowed to do on them, their surface and how steep they typically are, Forest Service trailheads and camping sites, the latest mapped edges of wildfires, and river gauges.
- **US public lands and Wilderness Areas.** See protected lands by managing agency, including access classifications and designations. Cycling routes are checked against federally designated Wilderness Areas. Coverage has gaps, so check with the land manager.
- **US Forest Service trails and recreation sites.** USDA Forest Service trails with reported allowed activities, seasons, surface, class and typical gradient. See trailheads, campgrounds, dispersed camping and picnic areas, including fees, opening status and reservation information where supplied.
- **Map corrections.** The trails come from OpenStreetMap, which anyone can add to. Polku can mark the paths that have no surface or MTB grade yet, and from any path or place you can go to OpenStreetMap to correct it or to see how it has changed over the years.
- **Official Swiss trail networks.** In Switzerland and Liechtenstein you see the official signed hiking, cycling and mountain bike routes, with any closures that have been reported. They come from swisstopo and SwitzerlandMobility.
- **US wildfire maps.** US wildfire perimeters are shown on the map. Route alerts check whether you cross or pass close to a mapped fire area.
- **Weather on other maps.** You can show snow cover, clouds and rain on a topographic map too. Choose whether the map goes dark at sunset.

### Route planning, elevation profiles and multi-sport routes

Mark waypoints on the map and Polku finds a route between them for your chosen sport. Drag the line onto a different trail or draw a section by hand. The distance, duration and estimated arrival time update as you edit.

- **Multi-sport routes.** Cycle to the water, paddle to an island and continue on foot. Each leg can have its own sport, routing preferences and pace; estimated times include changeovers.
- **Sport-specific routing profiles.** Each sport has its own route styles, such as flowing trails, technical riding or nature paths. You can also choose the terrain and surface you’d like, and whether to avoid climbs and big roads.
- **Everyday cycling and e-bike routing.** Everyday cycling favours cycleways and quiet roads, avoids busy roads when a reasonable detour is available, and shows distance on busy roads. The e-bike profile uses the same route preferences with its own speed.
- **Avoid areas and locations.** If there’s a place you’d rather stay away from, draw round it on the map and compare the new route with the old one before you take it.
- **Interactive elevation profiles.** Colour the elevation profile and the route by gradient, uphill or technical MTB difficulty, hiking difficulty, surface, way type, width, visibility, wind, temperature, rain or sport. You see how much of the route each colour covers and where those stretches are on the map. Open the profile up, and the terrain, wind, rain, daylight and temperature have rows of their own. On multi-day trips, inspect each day separately.
- **Multi-day routes, breaks and overnight stops.** Add a break or a night on the way. A night splits the trip into days, each with its own distance, climbing and time. If a day is getting very long, Polku can add the nights for you, by a lean-to, hut or campsite where the route passes one at the right point.
- **Worldwide route planning.** You can plan a route anywhere in the world, next summer’s trip to the Alps as easily as tonight’s ride from home.
- **Follow paths or draw a route manually.** A route can go along the paths from point to point, follow the paths you trace with your finger, go straight where there’s no path, or cross the water. If you put a point far from any path, such as on a hilltop, Polku tells you how far it is and can take the route straight there.
- **Alternative routes between waypoints.** For any part of the route you can ask for up to two other ways to the same place. You see how much longer each one is and how much of it is trail, and you can always go back to the route you had.
- **Waypoint editing.** Every waypoint has a card of its own. There you can name it, stop for a break or the night, or change the sport from there on.
- **Personal pace and travel time estimates.** You can set your own speed for each sport, and the times and the weather follow it. If you’ve added your activities, you can open a route you’ve done before and use the speeds of your own trips for every route in that sport.
- **Avoid trails and surfaces.** The route can keep off trails that are hard to see, overgrown or muddy, and off fallen trees. After rain it can also steer clear of mud and wet roots.
- **Private roads and access restrictions.** Routes keep off roads and paths marked as private. If you’re allowed to use one of them, you can let the route take the short cut.
- **Ferry routing.** A route usually goes round by land, but you can also let it take a ferry. The crossing gets a time of its own. Polku doesn’t know the timetables, so check those yourself, but in Finland Alerts tells you if the ferry isn’t running at the moment.
- **Route inspection by road or trail.** Tap a road, a trail or a cycleway, and you get the whole of it at once: its length, climbing, elevation profile and surface.
- **Route surface and road-type breakdown.** The finished route’s card tells you how much of it is trail, gravel or asphalt. Pick one of them, and those stretches light up on the map.
- **Route highlights.** A finished route’s card has a picture of the whole trip, with up to four highlights such as the biggest climb, a lake on the way or the place where you’ll sleep. Press one and the map goes there.
- **3D route flyover.** Choose Fly on the route card. If part of the trip falls after dark, compare the daylight view with the light at your planned times. Drag along the elevation profile to revisit any part of the route.
- **On-device route calculation.** If you choose On this device in the settings, your routes on land are worked out on your own phone or computer, and their points aren’t sent to any routing server.
- **Route notes.** You can write a note of your own on any waypoint. It goes along in the GPX file, but never into a link you share.
- **Shorten a route to get back in time.** On a day trip, set an earlier return time. Fit to your time shows where to turn off and which waypoints you would skip. You can undo the change.

### Route navigation and turn directions

Tap Go to see how far you have to go, how much climbing remains and when you can expect to arrive. After the first few minutes, Polku updates your arrival time using your actual pace.

- **Turn-by-turn route directions.** You see the next turn and the next place on the way, such as a ford, a shelter, drinking water or a point you’ve named. If rain, a headwind or the dark is less than an hour away, you see that too.
- **Off-route guidance.** If you stray off the route, an arrow points towards it and you see how far away it is. Press Route from here, and Polku draws you a way back.
- **Emergency location and coordinates.** Where you are · 112 shows your place in the form the emergency services use, the nearest road a car can reach and, in Finland, the municipality you’re in. You can also call the emergency number or send your place from there. It’s always in the menu, even when you’re not following a route.
- **Offline route following.** If you’ve saved the area on your phone, you can follow your route without a connection too.
- **GPS track recording.** When you finish, the way you went is kept in Where you’ve been. It stays on your own device. The track has a gap wherever the phone was locked.
- **Keep the screen awake.** With the phone locked, a web page can’t see where you are, so Polku can’t follow you until you unlock it. It doesn’t read the turns aloud either.
- **Transfer routes from desktop to phone.** If you’ve planned the route on a computer, press Share and then To your phone. It copies a link, which you can send to yourself and open on your phone.

### Weather forecasts, wind and daylight

Explore worldwide weather forecasts on an animated 48-hour map, with wind, rain, clouds, thunder, temperature and snow. The route forecast shows the weather at your estimated arrival times along every part of your route, up to 10 days ahead.

- **Weather-aware travel time and departure planning.** Polku looks up weather at the estimated time you reach each part of the route, rather than just at the starting point. Wind affects the travel time and therefore the forecast farther along the route. Choose the departure time or work backwards from when you need to arrive.
- **Weather map and rain radar.** Read the estimated arrival times on the lines ahead of the rain. Outside radar coverage the map shows a forecast. Switch to snow depth to see how much snow is on the ground.
- **Worldwide weather forecasts.** Polku uses the Finnish Meteorological Institute’s regional forecast in Scandinavia, Finland and the Baltics, and Open-Meteo elsewhere and if the regional forecast is unavailable. The weather map covers the world. Official weather warnings are a separate service.
- **Animated wave and river-flow maps.** Turn on Moving water, and you see it on the map too. At sea the waves and currents follow the forecast, on lakes Polku estimates the waves from the wind, and you see which way the rivers flow.
- **Light pollution and dark-sky map.** You can see where town lights hide the stars and where they don’t. With the clouds on too, stars stay on the map only where the sky is both dark and clear.
- **Weather on the elevation profile.** The weather on your way is one picture over the hills of your own route: the sky, the light, the rain, the wind and the temperature from start to finish. Slide your finger along it, and you see what the weather’s like at that moment and where on the map you’ll be. Up to three things worth knowing, such as thunder, a headwind or the dark, are marked on the picture.
- **Live rain radar and lightning.** The radar shows where it’s raining right now, and in Finland you also see the lightning of the last hour.
- **Road weather cameras and history.** In Finland, the road weather cameras show what it looks like out there right now, and you can play back the last 24 hours.
- **Hourly route weather forecast.** The weather card goes through your trip hour by hour: how warm it feels, how hard the gusts are, when it rains and how high the waves may be where you’ll be then.
- **Best departure and arrival time.** There’s a bar for each hour of the day, with the best time to leave marked, and one press takes you to it. You can say what matters to you, such as staying dry, daylight, a tailwind or cool air, and the best time changes with it. Polku doesn’t suggest an hour when thunder is forecast on your way or a severe official warning is in force there.
- **Your usual breaks and departure times.** Few trips go without a single stop. Once your earlier trips are in Polku, it also tells you when you’d arrive with your usual stops, and knows the hours you tend to go. If the weather’s much better at some other time, it suggests that instead. This is worked out on your own device too.
- **Headwind and tailwind in both directions.** A headwind can turn into a tailwind if you go round the other way. Press Reverse under the day, and you see the same day with the route turned round, and whether there’s less headwind. Your own route stays as it is until you choose to use the new one.
- **Local weather forecasts on the map.** Towns and villages on the map can show their sky and temperature, and a tap opens the place’s own forecast.
- **Sunrise, sunset and twilight.** Sunrise, sunset and twilight are worked out for the place and the day, also in the polar night and under the midnight sun.
- **Move a stop to spend less time in the rain.** The weather card can suggest a different place for a break. It tells you how much less time you would spend travelling in the rain and whether it might rain during the break.
- **Daylight on unlit paths.** On partly lit routes, check when to start to cover the unlit stretches in daylight. Paths with no lighting data count as unlit.

### Paddling, water routes and nautical maps

Explore nautical charts, depth contours and soundings along your paddling route. Polku combines Norwegian and Finnish nautical data, lake depth contours in Ontario and international marine data from Open Waters' Seascape and EMODnet.

- **Nautical charts, depth contours and soundings.** Polku draws depth areas, depth contours and soundings where data is available. Sources include Finnish charted waters and lake depths, Kartverket's Norwegian marine data, Ontario's lake depth contours, and Open Waters' Seascape using EMODnet, GEBCO and national surveys. EMODnet supplies European marine depth areas when Seascape is unavailable.
- **Lake depth maps and shallow water.** Depth shading covers about 1,900 lakes in Finland and 3,500 in Ontario, Canada. In Ontario, the colour shows the minimum depth you can infer from the contours.
- **Highlight shallows.** Stripes mark depths under 1.5 metres and dots mark the next band down to 3 metres.
- **Ocean depth map.** Zoom out to see where the continental shelf drops away into the deep ocean. Zoom in along the coast for depth contours and individual soundings where surveys are available.
- **Lake wave estimates and ice conditions.** Tap a lake and you see how high the waves are there and which way it’s calmer. In the cold months it also tells you whether the lake may be frozen. Polku doesn’t know whether the ice will hold.
- **Kayak, canoe and SUP routing profiles.** You can ask for a route that keeps near the shore, stays sheltered from the wind or goes straight across open water.
- **Nautical marks and fairways.** Fairways, buoys and lights are on the map, and in Finland a tap tells you more about each of them.
- **Live AIS vessel positions.** You see ships where they are right now, and a tap tells you a ship’s name, speed and destination. Reception varies by area, so the map may not show every ship.
- **Portage routing and locks.** The route takes you ashore to carry your boat round dams and rapids, along paths and quiet roads, keeping clear of houses. It goes through locks by water.
- **Wave estimates along paddling routes.** On Europe’s open sea the waves come from a sea forecast, swell included. On lakes and among islands Polku estimates them from the wind and the length of open water. Alerts tells you where they may be too rough for your kayak, canoe or SUP.
- **Shallow water and rock avoidance.** On Finland’s surveyed lakes and along the Norwegian coast, the route keeps off water less than half a metre deep when the way round is short. In Finland it goes round rocks under the surface in the same way. A swimming route doesn’t avoid shallow water or rocks under the surface.
- **River discharge measurements.** If you’re paddling a river in Finland or Sweden and there’s a measuring station near you on it, you see how much water is flowing and whether that’s usual for the date. In the United States, a paddling leg’s card lists the river gauges near the route.
- **Fairway crossing warnings for swimmers.** If you’re swimming in Finland, Alerts tells you about every boat fairway you’d cross.
- **USGS river gauges.** USGS river gauges show recent flow and water level measurements and recent flow history. Paddle legs list nearby gauges in travel order.

### Route generator and personalised routes

Choose your sport and direction, then set a distance or duration. You can ask for more gravel roads or trails you haven't used before. Compare the three routes side by side, edit a suggestion on the map or ask for more routes.

- **Automatic round-trip generator.** Tell Polku how far or how long you want to go, in which direction and on what kind of terrain. On land it evaluates hundreds or thousands of possible routes, ranks them by your preferences and selects the three strongest distinct candidates. Compare them, change a suggestion or request more. Where local calculation is not practical, the routing server suggests alternatives.
- **Time-based reachability map.** Set a one-way travel time, a round-trip duration or a time to be back. Tap a highlighted road or trail to plan a route there. Travel times exclude wind and stops. Routes avoid ferries.
- **Generate routes starting into the wind.** On a bike ride you can start into the wind, so that it helps you on the way home. If you’re only going one way, choose With the wind.
- **Round trips via a selected place.** You can also have the route go through a place you pick on the map, such as a café or a lookout.
- **Strava and Garmin activity heatmap.** Add your activities as GPX, FIT or TCX files, or as the whole zip you get from Strava or Garmin, and the map shows where you’ve been and which trails you haven’t tried yet. When you open a trip your watch or phone recorded, one press adds it too. The roads and trails you use most glow the brightest. Your activities stay on your device.
- **Route suggestions using unfamiliar trails.** If you add your own activities to Polku, it can suggest trails and roads you haven’t been on yet.
- **Personal climb times in the elevation profile.** If you’ve been up a climb before in the same sport and those trips are in Polku, the profile shows your best time, even if the route itself is new. From the third time on, it also shows how long the climb usually takes you.
- **Paddling and swimming round trips.** Round trips work on the water too, for example along the shore or round a lake. Of the ones about as long as you asked for, the first is the one that crosses the fewest shipping lanes.
- **Side-by-side route and profile comparison.** Press Compare to see side by side how the routes differ, for example in how hard the trails are, how much forest and shore there is, street lights and traffic. The map shows where. If none of them feels right, press More routes.
- **Interactive route suggestion editing.** If a suggestion is almost right, pull it on the map by its letter. The route then goes through the place where you let go, and its distance, time and profile are worked out again.
- **Frequently visited places and routes.** With your activities on the map, press a spot where you’ve been, and you see how often and when. The card that opens also shows the two trips you do most often there, and one press turns either of them into your route.
- **Trail percentage and weather for each suggestion.** When you ask for trails, compare the share on each route. Open a suggestion to check wind, rain or temperature along it before making your choice.

### Route warnings and safety information

- **Drinking water, food and facilities along a route.** On a finished route you see the drinking water, shelters, food shops and toilets near it, in the order you come to them and with the time you’ll be there. If there’s a stretch of more than five kilometres with no water or shop on the map, you see that too and know where to fill your bottles.
- **Official weather warnings.** In addition to worldwide weather forecasts, Polku checks official weather warnings in the US, Canada, Finland, Sweden, Norway, Germany, Austria, France and Ireland. It compares warnings with your route and estimated arrival times and tells you when official warnings cannot be checked.
- **Route check coverage and missing data.** Warnings, useful information and unchecked conditions are clearly separated. If a data source does not answer, cannot cover part of your route or was not checked, the planner tells you instead of implying that everything is fine.
- **Traffic disruptions and busy roads.** Alerts tells you about the busy roads on your route, and in Finland also about road works, accidents, closed roads and slippery surfaces.
- **Seasonal wildlife closures.** In Switzerland, Norway and Sweden you see if an area is closed for nesting birds or other wildlife on the day you’re there.
- **Darkness and street-lighting warnings.** If part of the trip is after dark, you see how long that part is and how much of it is lit.
- **Cafés and restaurants along a route.** Cafés, restaurants and pubs near your route are listed in the order you come to them, with the time you’ll be there. Where the opening hours are known, you see whether a place is open when you arrive.
- **Shop opening hours at arrival.** If a shop’s opening hours are on the map, you see whether it’s open when you arrive, except on public holidays. This works in Finland and ten other countries in Europe.
- **Steep slopes and technical trail alerts.** You’ll know in advance about steep climbs and descents, steps, technical trails and paths where bikes aren’t allowed.
- **Mapped and estimated surface information.** Nobody has mapped the surface of every path. You see how much of your route’s surface is on the map, how much Polku has estimated and how much nobody knows.
- **Unrouted leg warnings.** If Polku can’t find a way for some part of the route, it draws a dashed straight line there, and Alerts tells you why.
- **Coordinates for an emergency call.** Tap the blue location dot to see coordinates, accuracy, the age of the fix and the nearest mapped road accessible by car. Offline, the road is the last one Polku found. Polku makes no automatic call.

### Marked routes and places to stop

- **Nearby marked trails and route networks.** Browse marked routes by sport in Finland, Sweden, Norway and Estonia. You see each route’s sign where it’s mapped, its length, climb and elevation profile, how long it takes you and when you’d be back. In Finland the official routes from the national LIPAS database are included.
- **Import a marked route into your plan.** You can take an official route just as it is, or make it part of your own.
- **Lean-tos, shelters and wilderness huts.** The map also shows good places to stop, such as lean-tos, huts and campfire sites.
- **Find nearby water, shelter, food and toilets.** Open Search, and the nearest drinking water, shelter, food or toilet is one press away, with nothing to type. While you’re adding the next place to your route, Polku looks near the end of the route.
- **Outdoor facilities and points of interest.** You can also find campsites, drinking water, swimming spots, toilets and bike parking. When you zoom in, shops, cafés, restaurants and pharmacies show up as well.

### Live trains and public transport

- **Live trains in Finland and Norway.** Turn on Trains in Layers and you see the trains moving on the map in Finland and Norway. Tap one for its route, its stops and whether it’s late. In Norway about one train in four doesn’t send its position, so it isn’t on the map.
- **Railway station arrivals and departures.** Tap a railway station in Finland or Norway and you see its departures and arrivals, their tracks and any delays.
- **Bus and tram stop timetables.** Tap a bus or tram stop in Finland and you see the next departures, for other days too. A few stops have no timetable. The times are the timetable’s, so Polku doesn’t know about delays. FlixBus isn’t included.
- **Return train connections from your route.** In Finland and Norway, tap a station near your route, and you see the next direct train back to near where you started, from the time you’ll be there. Polku doesn’t look for journeys with a change.
- **Offline public transport timetables.** Bus and tram stops you’ve opened work without a connection too. If you’ve saved an offline map in Finland, all the others do as well. Train timetables need a connection.

### Winter maps, snow and avalanche forecasts

- **Winter trail and ski-track maps.** You see which paths are ploughed, and where the ski tracks, skating routes and snowmobile routes go.
- **Snow depth maps.** You can check how deep the snow is, from the forecast and from the Finnish Meteorological Institute’s measurements.
- **Sea ice and ice roads.** You can look at the sea ice and the ice roads, and Alerts tells you if your route goes through a place that’s mapped as thin ice. Polku doesn’t know whether the ice will hold.
- **Snow and route travel time.** Snow slows you down, and Polku counts that in your travel time. New snow in the forecast turns the landscape white on the map too.
- **Avalanche forecasts and slope warnings.** In Europe’s forecast regions you see the day’s avalanche danger. On a winter hike, Alerts tells you which parts of your route are on or below the slopes the bulletin names. The bulletin is for a whole region, so judging a single slope is always up to you.
- **Ski pistes, lifts and mountain huts.** Pistes, lifts, ski touring routes and mountain huts are on the map all over the world.

### Offline maps and offline routing

- **Offline maps along a route.** Choose Offline on a finished route to save the map, routing data and forecast along the way. You can include terrain and see the size before you download.
- **Download entire map regions.** Download an area directly from the map, including selected official maps: Finland’s terrain map, Norway’s Norgeskart and Sjøkart, USGS Topo, France’s Plan IGN, Austria’s basemap.at, the official maps of Germany and Spain, and maps of Queensland and Tasmania. In Finland you can also download the terrain and routing data of the whole country.
- **Offline routing and route planning.** Save the routing data and you can plan new routes offline as well. For all of Finland it’s 127 MB.
- **Check offline coverage before leaving.** Before you leave, you can check at home what will still work when there’s no signal.
- **Official national maps offline.** You can also keep the official maps of Norway, France, Austria, Germany, Spain, the United States, Queensland and Tasmania on your device.
- **Pause and resume offline downloads.** You can pause a big download and go on with it later, even if you’ve reloaded the page in between.
- **Automatic updates for saved trails and places.** Saved areas open from your device. Polku updates trails and places weekly when online unless data saving is on. Tap the offline notice to check the date and coverage.

### GPX, activity files and route sharing

- **Saved routes and recent plans.** You see a picture of every route you’ve saved, and the last ten you didn’t save are kept too.
- **Share routes by link.** Send a friend a link, and they get your route with its departure time, or just a single spot, on their own map.
- **Export to Garmin, Wahoo, Suunto and other devices.** Pick your watch or bike computer, and Polku makes a file that suits it, whether it’s a Garmin, Wahoo, Suunto, COROS, Polar or Karoo.
- **GPX, KML, FIT and TCX imports.** You can open GPX, KML, FIT and TCX files from other apps, and several GPX or KML files at once.
- **Export turn-by-turn directions.** The file for a Garmin, Suunto or Wahoo also tells you where to turn, with the names of the streets and trails.
- **Snap recorded GPS tracks to trails.** If you’ve recorded a track with a watch, Polku can put it on the paths it goes along, and then you see their surfaces as well.
- **Saved route version history.** If you change your mind about a saved route, you can go back to the original or to one of up to five earlier versions.
- **GPX with complete route plan.** Save a route as a GPX file, and when you open it in Polku later everything is still there: the stops, the sports, the areas to avoid and the departure time. You can also move all your routes and settings to another device in one file.
- **Example routes.** If you’d like to see what a finished route looks like, open one of the four examples, such as the hike in Koli or the paddle in Helsinki.
- **Install Polku as a web app.** Polku works in the browser, but you can also install it with an icon of its own. On Android you can then open a route in it straight from another app.
- **Print a topographic map or save a PDF.** Print an area on one, four or nine sheets. Add a coordinate grid, magnetic declination, a map key and your own heading.
- **Route maps with turn directions.** Choose a scale to see how many sheets the route needs. Include the elevation profile, your notes and turn directions or leave them off for a larger map.

### Map display and accessibility

- **High-contrast map and controls.** For bright sunlight there’s a view with thicker trails and clearer buttons and text.
- **Dark mode.** In the evening you can switch to dark panels and a night map.
- **Full-screen map view.** One press hides the menus and buttons when you just want to look at the map. Up close the route’s line opens so that you see the trail inside it.
- **Keyboard navigation.** You can move the map and draw a route with the keyboard alone.
- **Reduced-motion support.** If you’ve asked for less motion in your device’s settings, the weather on the map stays still.

<!-- /features -->
