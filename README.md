# Polkumap

The public pages of [Polku](https://polkumap.com), a free outdoor map and
route planner for cycling, running, hiking, paddling and swimming: the front
page, the sport pages and the guides, in English and Finnish. The map itself
is at [polkumap.com](https://polkumap.com). Found a problem on a page, or
have an idea? [Open an issue](https://github.com/TommiContursi/Polkumap/issues/new/choose).

The code is under the [MIT licence](LICENSE), the words and pictures under
[CC BY 4.0](LICENSE-CONTENT.md); Poju and the Polku logo are outside both.

## What Polku does

<!-- features: made from data/features.json by node tools/check.mjs --readme; change that file, not this list -->

### The weather where you’ll be, when you’ll be there

Polku works out when you reach each part of the route and shows the forecast for that place and hour, up to 10 days ahead. The wind slows you down or speeds you up, so your times count it too. Best time to leave compares the hours of the day for you. Or say when you want to be there, and Polku says when to go.

### What’s in the way, before you set off

Alerts goes through the route for you, for the time you’ll be at each spot: weather warnings, fallen trees, access restrictions, road works, shooting ranges, rough water. Press Avoid it and the route goes round the place. If a source doesn’t answer, Alerts tells you what wasn’t checked.

### Routes over water, not just round it

Sea kayak, canoe, SUP or open-water swimming: Polku has a water router of its own, and it works anywhere in the world. It goes round land, reeds, rocks and shallows, crosses shipping lanes straight and carries round dams and rapids. It also estimates the waves for your craft from the wind.

### One trip, many sports

Ride to the shore, paddle to an island and run on the other side, all on one route. Each leg has its own sport, route style and speed, and the changeovers are in the schedule. Polku also warns you if your bike or boat would be left somewhere you don’t come back to.

### A map made for trails

The colour of a trail tells how hard it is to ride, and the arrows how hard it is to climb. Tilt the map and the hills rise, lit by the sun at the hour you pick.

- **MTB and uphill difficulty.** Mountain biking difficulty from S0− to S6 and uphill difficulty from ↑S0 to ↑S5
- **Trail details.** Trail width and visibility, wet and overgrown stretches, fallen trees and gates
- **Official maps.** The official topographic map of the country you look at, from Finland and Norway to Switzerland and Japan
- **Finland’s own terrain.** In Finland, the National Land Survey’s bogs, rock, stones and buildings on Polku’s own map
- **The shape of the land.** Hillshade, 3D terrain and contour lines every 1 m up close
- **Lit streets and trails.** See which streets and trails are lit after dark, and where nobody has mapped it.
- **Cycleways.** The cycleways, which of them are paved, and the paths where bikes aren’t allowed.
- **Hiking difficulty.** Colour the trails by their hiking grade, from T1 to T6.
- **Where the uphill grade comes from.** Polku works it out from the elevation along the trail, its surface and its technical difficulty. Where OpenStreetMap has a grade, that one counts.
- **Forests and bogs.** Coniferous, mixed and deciduous forest in Finland, Sweden, Norway and Estonia, and Finland’s bogs by kind.
- **Property boundaries.** Where one property ends and the next begins in Finland, Norway, Austria, Czechia, Estonia, France and the Netherlands.
- **Aerial photos.** The ground from above, with the names, roads, trails and borders you choose on top, or none.
- **Gates, fences and fords.** Gates, fences, barriers, fords and boardwalks, and who may pass.
- **Slope.** Steep ground coloured in four bands, anywhere in the world.
- **A globe.** Zoom all the way out and the map turns into a globe.
- **What’s missing from the map.** The paths that have no surface or MTB grade in OpenStreetMap yet.
- **Put it right.** Open a path or a place in OpenStreetMap and correct it there, or see how it has changed over the years.

### Draw a route with your finger

Tap the map and the route follows the trails from point to point. Drag it anywhere, or draw along the paths you mean. The bar at the foot of the map keeps the distance, the time and the climb in sight.

- **The kind of route you like.** Route styles for each sport: flowing trails, technical riding, paved roads, nature paths or close to the shore
- **Round a place you don’t want.** Avoid an area: draw round it, and see the new route beside the old one before you take it
- **Elevation profile.** A profile coloured by gradient, surface, trail width or the weather
- **Breaks and nights.** Breaks and nights on the way, and the lean-tos, huts and campsites near by
- **Anywhere in the world.** The same routing, speeds and route styles in any country
- **Three ways to draw.** Follow the paths, trace the ones you mean with your finger, or draw straight across a gap. Mix them on one route.
- **Other ways there.** Other ways to the same place, with how much farther they are and how much of them is trail.
- **Points.** Move, name and reorder them, stop at one, or change the sport or the route style from there on.
- **Trips of several days.** Say where you spend the night and when you go on. Each day has its own distance, climb, time and breaks.
- **Your speed.** Set your own speed for each sport. The times and the weather follow it.
- **Your own pace.** If you’ve been along a route before, Polku also says how long it takes you, from your own trips on your device.
- **Faint trails and fallen trees.** The route can keep off paths that are hard to see, overgrown or muddy, and off trees that have fallen across them.
- **Wet ground.** After rain, the route can keep off muddy paths and wet roots.
- **Private roads.** Routes keep off roads marked private. If you have permission, you can let them take the short cut.
- **Ferries.** Go round by land or take the ferry. The crossing has its own time, whatever your speed.
- **Any road or trail.** Tap one to see its length, climb, profile and surface.
- **What the route is made of.** How much of it is trail, gravel or asphalt, and where on the map.
- **Where your routes are worked out.** Choose On this device, and the points of a route on land aren’t sent to any routing server.

### Fly the route before you go

Press Fly on a finished route and the camera follows it over the hills, in the light of the hour you’ll be there.

- **Look closer.** Drag along the profile to look at any part of the way
- **Send the flight.** Send a link that opens in the flight to whoever’s coming along
- **Sun and shadows.** Hills, trees and buildings cast their shadows for the hour you pick
- **Buildings in 3D.** They stand up at their mapped or estimated heights.

### The weather on the map

Move through 48 hours of rain, wind, clouds, thunder, temperature and snow. With a route on the map, your trip is on the same timeline.

- **Moving water.** The water moves too: waves as the forecast has them, and rivers and currents going their way
- **Wind on the route.** The headwind, crosswind and tailwind along your route
- **Rain and lightning now.** The Finnish Meteorological Institute’s rain radar and the last hour’s lightning
- **How the road looks.** Road weather cameras in Finland: the picture now, and the last 24 hours as a film
- **Hour by hour.** The temperature and how it feels, the gusts, the rain and the waves for every hour of your trip, where you’ll be then.
- **Weather at places.** The sky and the temperature at places on the map. Tap one for its wind, gusts, rain and snow.
- **Daylight.** Sunrise, sunset and twilight for the place and the day, also in the polar night and under the midnight sun.

### See how deep the water is

Shades of blue show the depth of about 1,900 lakes in Finland. The sea has its depths, fairways and sea marks, there and far beyond.

- **Route styles on water.** Sheltered, near the shore or straight across: the choice is yours in a kayak, a canoe or on a SUP
- **Sea marks.** Fairways, buoys, lights and their sectors, and a tap tells more about each
- **Who else is on the water.** Ships on the map where they are right now
- **Portages and locks.** Carries round dams and rapids, and the locks you can paddle through
- **Waves on your route.** Worked out from the wind and how much open water it blows over.
- **Shallow water.** On the lakes that have been surveyed, the route keeps off water under half a metre deep when the way round is short.
- **Swimming across a fairway.** Alerts tells a swimmer about every boat fairway on the way.
- **A ship’s details.** Tap a ship for its name, speed, course and destination, or let the map follow it.

### Let Polku suggest a route

Say how far or how long, and which way. You get three routes to compare: round trips, or one way to somewhere else.

- **Start into the wind.** Into the wind first, so it helps you home
- **By way of a café.** Through a place you tap on the map, such as a café or a lookout
- **New to you.** On trails and roads that are new to you: Polku reads your own activities, and they stay on your device
- **Round trips on the water.** On the water too, along the shore or round the lake
- **Compare the three.** By distance, time, climb, share of trails and what you’d go along twice.
- **By ferry too.** A round trip by bike or on foot can cross by a ferry that carries cars. The suggestion says that its timetable isn’t checked.
- **Where you’ve been.** Add your activities as GPX, FIT or TCX files, or the whole zip from Strava or Garmin, and see the trails and roads you haven’t been along yet. They stay on your device.

### What Alerts looks for

- **What the weather services warn about.** Official weather warnings in Finland, Sweden, Norway, Germany, Austria, France, Ireland, Canada and the United States
- **Traffic and roads.** Busy roads, road works, accidents and slippery roads
- **Closed for wildlife.** Areas closed for nesting birds and other wildlife in Switzerland, Norway and Sweden, on the day you’re there
- **Dark stretches.** How much of the trip is in the dark, and how much of that is lit
- **What isn’t known.** What couldn’t be checked, and why
- **Steep and technical parts.** Steep climbs and descents, steps and technical trails.
- **Mapped or estimated.** How much of the route has its surface mapped, how much is an estimate and how much nobody knows.
- **Legs with no route.** If a leg can’t be routed, it’s a dashed straight line and Alerts says why.

### Marked routes and places to stop

- **Marked routes near you.** The official routes near you on one list: 11 kinds in Finland, from nature trails to ski tracks
- **Follow an official route.** Follow one on its recorded line, or add it to your own route
- **Where to stop.** Lean-tos, huts, campfire sites and landing places
- **Places on the map.** Campsites, shelters, picnic tables, drinking water, swimming spots, harbours, toilets and bike parking.
- **Shops and food.** Shops, cafés, restaurants, bars and pharmacies.

### Winter

- **Where to go in winter.** Ploughed paths, ski tracks, skating and snowmobile routes
- **Snow.** Snow depth, and the Finnish Meteorological Institute’s measurements
- **Ice.** Sea-ice charts, ice roads and warnings of thin ice
- **Avalanche danger.** The day’s highest avalanche danger level in Europe’s forecast regions.
- **Snow in your times.** Snow slows you down, and your times count it.
- **Snow on the hills.** The forecast’s new snow whitens the map, in 3D too.

### With no signal

- **Along your route.** Save the map, the terrain and the forecast along your route, and see the size first
- **A whole region.** Or save a whole region, or all of Finland
- **Routes too.** Plan routes offline too: all of Finland’s routing data is 127 MB
- **Try it at home.** Check before you leave what works without a connection
- **Official maps offline.** Keep the official maps of Norway, France, Austria, Germany, Spain, the United States, Queensland and Tasmania on your device.
- **Pause a download.** Stop a big one and go on later, also after a reload.

### Save, share and take along

- **Your routes.** A picture of each of your routes, and the last ten you drew and forgot to save
- **A link to share.** A link opens your route, or a single spot, for anyone
- **FIT and GPX.** A FIT course for a Garmin or a Wahoo, or a GPX file, with no account
- **GPX and KML files.** Open several GPX or KML files at once and pick which tracks to keep
- **Earlier versions.** Changed your mind? Go back to the original or to one of up to five earlier versions.
- **Your departure goes along.** The link has the time you leave, so whoever opens it sees the same weather.
- **What’s on the way.** A FIT course has the heights, your time, and a point at each ford, dam and carry on the way.
- **To another device.** Put your routes and settings in one file and open it on another phone or computer.

### In bright sun and in the dark

- **In bright sunlight.** High contrast: thicker trails, clearer buttons and darker words
- **In the dark.** Dark panels and a night map
- **By keyboard.** Move the map and draw a route without a mouse.
- **Less motion.** If your device is set to reduce motion, the weather on the map stands still.

<!-- /features -->
