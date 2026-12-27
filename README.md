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

### A route generator that finds you three good loops

Pick a start, your sport and how far or how long you want to go. Polku goes through the roads and trails around you, tries hundreds of loops on your own device, sometimes thousands, and shows you the best three that really are different from each other. You see how much climbing, trail, forest, shoreline and traffic there is on each, and you can drag a loop on the map until it’s just right. On a bike you can also ask to start into the wind, so that it helps you home.

### How far could you go in two hours?

Choose how much time you’ve got, and the map lights up the roads and trails you can reach and still get back from in time. Every hill and surface counts, and so does your own speed, so a lean-to on the far side of a bog can stay dark even if it’s very close as the crow flies. Tap a lit trail and Polku makes you a route there.

### Let years of rides and runs find you new trails

Strava and Garmin will both send you your whole activity history as a single zip file. Add it to Polku, and every road and trail you’ve been on starts to glow on the map. Then ask for a loop from where you usually start, and Polku uses the trails that are still dark wherever it can. For each suggestion you see how much of it is new to you, and on climbs you know, the elevation profile has your own times. Your history stays on your own device, because that’s where all of this is worked out.

### Fly your route before you go

When your route is finished, you can fly over the whole of it. The hills rise around you, the route stands up from the ground as a see-through wall, and the nearest peaks and lakes are labelled. You can stop anywhere to see what time you’d be there and whether it’d be sunny or raining. It’s fun just to watch, but it also gives you a pretty good idea of the day ahead.

### The weather where you’ll be by then

An ordinary forecast tells you whether it’ll rain at Koli in the afternoon, but not which part of your route you’ll be on when it does. Polku works out when you’ll be at each part of the route and shows you the weather for that place at that time. If a headwind is going to slow you down, the times and the weather are worked out again. Change when you leave, and you can see straight away whether you’d beat the rain and whether it’d get dark on the way, and Polku can suggest the best time to go too.

### Find dark skies and clear nights

Polku uses light pollution data to estimate how many stars you might see at a particular spot on a clear, moonless night. In central Helsinki it's around 200; in the wilderness of eastern Lapland it's close to 4,000. Combine this with the cloud forecast and the map shows where the sky is expected to be clear at your chosen time. Rather useful for finding somewhere to photograph the night sky or watch the northern lights.

### Wave forecasts for lakes and sheltered waters

Polku has its own way of estimating waves on lakes and among islands. Every hundred metres along a water route, it measures the open water in different directions up to 50 kilometres away. Combining this with the wind forecast for the actual time you'll be there gives an estimate even in places without a dedicated wave forecast. Compare different departure times and see warnings tailored to your craft. On Europe's open sea, Polku also uses marine forecasts.

### Climbing difficulty, calculated trail by trail

A technically easy trail can still be an exhausting climb. Polku samples elevation data every few metres and estimates gradients in short sections, combining that with surface and technical difficulty to estimate how hard a trail is to ride uphill, even if nobody has graded it. You can colour the map, your planned route and its elevation profile by climbing difficulty, technical difficulty and many other characteristics. To see the colours in the picture, open Layers and choose Uphill under Trail colours.

### Plan an entire multi-day, multi-sport adventure

Cycle to a lake, paddle into the islands, spend a night there and go for a run before continuing in the morning. Plan the entire trip as one route, with routing and pace specific to each sport and time set aside for breaks, overnight stays and changes of sport. Polku can suggest overnight stops for long trips on land. It even remembers where you left your bike or kayak and warns you if the route never returns to collect it.

### Find out what awaits along the route

Polku brings together more than 60 kinds of route alerts and information about services along the way. It checks for things such as thunderstorms, steep climbs, road closures, ferry disruptions, access restrictions and islands closed during nesting season, taking your location along the route, sport and estimated arrival time into account. It also shows where you could refill your water, stop at a shop or take a break at a shelter.

### Detailed terrain and trail maps

You can see what kind of trail is waiting for you before you leave home. Trails can be coloured by how hard they are to ride or to climb, and the arrows point uphill. Press 3D and the hills rise, lit by the sun at the hour you choose.

- **MTB trail and climbing difficulty.** S0− is the easiest trail and S6 the hardest. Climbs have a scale of their own, from ↑S0 to ↑S5, so you can guess beforehand where you’ll be pushing the bike.
- **Trail surface and features.** Tap a trail to see how wide and how easy to follow it is, and whether it’s wet, overgrown or blocked by a fallen tree, as long as somebody has mapped it.
- **Where you are.** Show my location finds you on the map and follows you as you go.
- **Official maps.** The National map selects official topographic maps in Austria, Canada, Czechia, Estonia, Finland, France, Germany, Japan, Liechtenstein, Norway, Spain, Switzerland, Taiwan and the United States, plus Queensland and Tasmania in Australia, French Guiana, and the overseas islands of France and the United States. USGS Topo covers all 50 states. Use Polku’s own layers on top.
- **Detailed Finnish terrain maps.** In Finland the map also has the National Land Survey’s bogs, rock, stones and buildings.
- **Additional terrain details in Sweden, Norway and Estonia.** In Sweden, Norway and Estonia you see the names of islets, bogs, capes, hills and valleys, and also power lines, masts, dams, car parks, and the stones and rapids in the water. Tap a power line or a mast, for example, and you see what it is. These aren’t saved with an offline map yet.
- **Trails missing from OpenStreetMap.** In Finland the map also shows, as thin dashed lines, trails that are in the National Land Survey’s data but not in OpenStreetMap. Routes don’t follow them.
- **Elevation and terrain relief.** Hillshade and contour lines make the shape of the land easy to read, and when you zoom in the lines are 1 m apart.
- **Sun and shadows.** The map can show where hills, trees and buildings cast their shadows at each hour, which helps if you’d like to have your coffee break in the sun.
- **3D view.** The 3D button raises the hills, and the buildings stand up at their mapped or estimated heights. When you zoom all the way out, the map turns into a globe.
- **Lit streets and trails.** If you’re out after dark, you can see which streets and trails have lights, which don’t, and where nobody has mapped it.
- **Cycleways.** You can make the cycleways stand out from the other streets, and the line tells you whether they’re paved. Paths where bikes aren’t allowed are marked in red.
- **Hiking difficulty.** Tap a hiking trail to see its hiking grade, from T1 to T6, if somebody has mapped it.
- **Forests and bogs.** In Finland, Sweden, Norway and Estonia the map can show whether a forest is coniferous, mixed or deciduous. In Finland it also tells the different kinds of bog apart.
- **Gates, fences and fords.** Gates, barriers, fences, fords and boardwalks are on the map too, and the colour of a gate tells you who can go through. A gate that’s locked for cars looks closed even if you can get through on foot or by bike, so tap it to see.
- **Property boundaries.** You can see where one property ends and the next begins in Finland, Norway, Austria, Czechia, Estonia, France and the Netherlands.
- **Aerial photos.** Sometimes a photo tells you more than a map. You choose which names, roads, trails and borders are drawn on top of it, if any.
- **Steep slopes.** You can colour slopes of 30° or more anywhere in the world, so the steepest sides of a fell are easy to see in advance.
- **Search.** You can look up places, lean-tos and huts, and in Finland also the official routes, 11 kinds from nature trails to ski tracks. Search finds Polku’s own map layers and settings too. You can also paste in coordinates, as degrees, UTM or MGRS, or a plus code.
- **Extra layers in the US.** In the United States, Polku can also show the public lands and who looks after them, Forest Service trails with what you’re allowed to do on them, their surface and how steep they typically are, Forest Service trailheads and camping sites, the latest mapped edges of wildfires, and river gauges.
- **Improving the map.** The trails come from OpenStreetMap, which anyone can add to. Polku can mark the paths that have no surface or MTB grade yet, and from any path or place you can go to OpenStreetMap to correct it or to see how it has changed over the years.
- **Swiss official route networks.** In Switzerland and Liechtenstein you see the official signed hiking, cycling and mountain bike routes, with any closures that have been reported. They come from swisstopo and SwitzerlandMobility.
- **US wildfires.** US wildfire perimeters are shown on the map. Route alerts check whether you cross or pass close to a mapped fire area.

### Planning and changing your route

Tap the map where you want to go, and the route follows the trails from point to point. You can drag the line from any spot to change it, or draw with your finger along the paths you have in mind. The distance, the time and your arrival stay at the bottom of the map.

- **Route styles.** Each sport has its own route styles, such as flowing trails, technical riding or nature paths. You can also choose the terrain and surface you’d like, and whether to avoid climbs and big roads.
- **Avoid an area.** If there’s a place you’d rather stay away from, draw round it on the map and compare the new route with the old one before you take it.
- **Elevation profile.** Colour the elevation profile and the route by gradient, uphill or technical MTB difficulty, hiking difficulty, surface, way type, width, visibility, wind, temperature, rain or sport. You see how much of the route each colour covers and where those stretches are on the map. Open the profile up, and the terrain, wind, rain, daylight and temperature have rows of their own. On multi-day trips, inspect each day separately.
- **Breaks and nights.** Add a break or a night on the way. A night splits the trip into days, each with its own distance, climbing and time. If a day is getting very long, Polku can add the nights for you, by a lean-to, hut or campsite where the route passes one at the right point.
- **Anywhere in the world.** You can plan a route anywhere in the world, next summer’s trip to the Alps as easily as tonight’s ride from home.
- **Ways to draw.** A route can go along the paths from point to point, follow the paths you trace with your finger, go straight where there’s no path, or cross the water. If you put a point far from any path, such as on a hilltop, Polku tells you how far it is and can take the route straight there.
- **Alternative routes.** For any part of the route you can ask for up to two other ways to the same place. You see how much longer each one is and how much of it is trail, and you can always go back to the route you had.
- **Waypoints.** Every waypoint has a card of its own. There you can name it, stop for a break or the night, or change the sport from there on.
- **Your own speed.** You can set your own speed for each sport, and the times and the weather follow it. If you’ve added your activities, you can open a route you’ve done before and use the speeds of your own trips for every route in that sport.
- **Trails to avoid.** The route can keep off trails that are hard to see, overgrown or muddy, and off fallen trees. After rain it can also steer clear of mud and wet roots.
- **Ways marked private.** Routes keep off roads and paths marked as private. If you’re allowed to use one of them, you can let the route take the short cut.
- **Ferries.** A route usually goes round by land, but you can also let it take a ferry. The crossing gets a time of its own. Polku doesn’t know the timetables, so check those yourself, but in Finland Alerts tells you if the ferry isn’t running at the moment.
- **Any road or trail.** Tap a road, a trail or a cycleway, and you get the whole of it at once: its length, climbing, elevation profile and surface.
- **What the route is made of.** The finished route’s card tells you how much of it is trail, gravel or asphalt. Pick one of them, and those stretches light up on the map.
- **Highlights.** A finished route’s card has a picture of the whole trip, with up to four highlights such as the biggest climb, a lake on the way or the place where you’ll sleep. Press one and the map goes there.
- **A flight over your route.** Fly takes you along the finished route in 3D over an aerial photo, in a minute at most. If part of the trip is after dark, you can also see it in the light there’ll be then.
- **Routes on your own device.** If you choose On this device in the settings, your routes on land are worked out on your own phone or computer, and their points aren’t sent to any routing server.
- **Your own notes.** You can write a note of your own on any waypoint. It goes along in the GPX file, but never into a link you share.

### Route navigation and following

When it’s time to set off, press Go on your phone. You see in big figures how far there is to go, how much climbing is left and when you’ll arrive. After the first few minutes, the arrival time is worked out from the pace you’re actually going at.

- **Turn-by-turn route following.** You see the next turn and the next place on the way, such as a ford, a shelter, drinking water or a point you’ve named. If rain, a headwind or the dark is less than an hour away, you see that too.
- **Back to the route.** If you stray off the route, an arrow points towards it and you see how far away it is. Press Route from here, and Polku draws you a way back.
- **Emergency location and coordinates.** Where you are · 112 shows your place in the form the emergency services use, the nearest road a car can reach and, in Finland, the municipality you’re in. You can also call the emergency number or send your place from there. It’s always in the menu, even when you’re not following a route.
- **Following a route offline.** If you’ve saved the area on your phone, you can follow your route without a connection too.
- **Your trip is kept.** When you finish, the way you went is kept in Where you’ve been. It stays on your own device. The track has a gap wherever the phone was locked.
- **Keep the screen on.** With the phone locked, a web page can’t see where you are, so Polku can’t follow you until you unlock it. It doesn’t read the turns aloud either.
- **From your computer to your phone.** If you’ve planned the route on a computer, press Share and then To your phone. It copies a link, which you can send to yourself and open on your phone.

### Weather forecasts, wind and daylight

Explore worldwide weather forecasts on an animated 48-hour map, with wind, rain, clouds, thunder, temperature and snow. The route forecast shows the weather at your estimated arrival times along every part of your route, up to 10 days ahead.

- **Worldwide weather forecasts.** Polku uses the Finnish Meteorological Institute’s regional forecast in Scandinavia, Finland and the Baltics, and Open-Meteo elsewhere and if the regional forecast is unavailable. The weather map covers the world. Official weather warnings are a separate service.
- **Animated waves and river flow.** The water moves on the map too. At sea the waves and currents follow the forecast, on lakes Polku estimates the waves from the wind, and you see which way the rivers flow.
- **Dark sky.** You can see where town lights hide the stars and where they don’t. With the clouds on too, stars stay on the map only where the sky is both dark and clear.
- **Route weather and elevation profile.** The weather on your way is one picture over the hills of your own route: the sky, the light, the rain, the wind and the temperature from start to finish. Slide your finger along it, and you see what the weather’s like at that moment and where on the map you’ll be. Up to three things worth knowing, such as thunder, a headwind or the dark, are marked on the picture.
- **Rain and lightning now.** The radar shows where it’s raining right now, and in Finland you also see the lightning of the last hour.
- **Road weather cameras.** In Finland, the road weather cameras show what it looks like out there right now, and you can play back the last 24 hours.
- **Hour by hour.** The weather card goes through your trip hour by hour: how warm it feels, how hard the gusts are, when it rains and how high the waves may be where you’ll be then.
- **Best time to leave.** There’s a bar for each hour of the day, with the best time to leave marked, and one press takes you to it. You can say what matters to you, such as staying dry, daylight, a tailwind or cool air, and the best time changes with it. Polku doesn’t suggest an hour when thunder is forecast on your way or a severe official warning is in force there.
- **Your usual stops and hours.** Few trips go without a single stop. Once your earlier trips are in Polku, it also tells you when you’d arrive with your usual stops, and knows the hours you tend to go. If the weather’s much better at some other time, it suggests that instead. This is worked out on your own device too.
- **Compare wind in both directions.** A headwind can turn into a tailwind if you go round the other way. Press Reverse under the day, and you see the same day with the route turned round, and whether there’s less headwind. Your own route stays as it is until you choose to use the new one.
- **Weather at places.** Towns and villages on the map can show their sky and temperature, and a tap opens the place’s own forecast.
- **Daylight.** Sunrise, sunset and twilight are worked out for the place and the day, also in the polar night and under the midnight sun.

### Paddling, water routes and nautical maps

Explore nautical charts, shorelines, depth areas, depth contours and soundings far beyond Finland. Polku combines Norwegian and Finnish nautical data, depth contours on lakes in Ontario, and international marine data from Open Waters' Seascape and EMODnet.

- **Depth charts around the world.** Polku draws depth areas, depth contours and soundings where data is available. Sources include Finnish charted waters and lake depths, Kartverket's Norwegian marine data, Ontario's lake depth contours, and Open Waters' Seascape using EMODnet, GEBCO and national surveys. EMODnet supplies European marine depth areas when Seascape is unavailable.
- **Estimated waves on lakes.** Tap a lake and you see how high the waves are there and which way it’s calmer. In the cold months it also tells you whether the lake may be frozen. Polku doesn’t know whether the ice will hold.
- **Route styles on water.** You can ask for a route that keeps near the shore, stays sheltered from the wind or goes straight across open water.
- **Sea marks.** Fairways, buoys and lights are on the map, and in Finland a tap tells you more about each of them.
- **Ships nearby.** In the northern Baltic you see the ships where they are right now, and a tap tells you a ship’s name, speed and destination.
- **Portages and locks.** The route takes you ashore to carry your boat round dams and rapids, along paths and quiet roads, keeping clear of houses. It goes through locks by water.
- **Wave conditions along your paddling route.** On Europe’s open sea the waves come from a sea forecast, swell included. On lakes and among islands Polku estimates them from the wind and the length of open water. Alerts tells you where they may be too rough for your kayak, canoe or SUP.
- **Shallow water.** On Finland’s surveyed lakes and along the Norwegian coast, the route keeps off water less than half a metre deep when the way round is short. In Finland it goes round rocks under the surface in the same way. A swimming route doesn’t avoid shallow water or rocks under the surface.
- **River flow.** If you’re paddling a river in Finland or Sweden and there’s a measuring station near you on it, you see how much water is flowing and whether that’s usual for the date. In the United States, a paddling leg’s card lists the river gauges near the route.
- **Swimming across a fairway.** If you’re swimming in Finland, Alerts tells you about every boat fairway you’d cross.
- **US river gauges.** USGS river gauges show recent flow and water level measurements and recent flow history. Paddle legs list nearby gauges in travel order.

### Round trips and personalised route suggestions

Polku evaluates hundreds or thousands of possible routes around your starting point and selects the best distinct alternatives according to your preferences: distance or duration, sport, direction, suitable trails and surfaces, and much more. You can compare the routes and their profiles, adjust them or ask for more suggestions.

- **How far can I go?.** Give a time, and all the roads and trails you can reach by land light up. Give a time, and all the roads and trails you can reach by land light up. The wind, stops and ferries aren’t counted in that. Tap a lit trail and you have a route there.
- **Start into the wind.** On a bike ride you can start into the wind, so that it helps you on the way home. If you’re only going one way, choose With the wind.
- **By way of a café.** You can also have the route go through a place you pick on the map, such as a café or a lookout.
- **Your activity history on the map.** Add your activities as GPX, FIT or TCX files, or as the whole zip you get from Strava or Garmin, and the map shows where you’ve been and which trails you haven’t tried yet. When you open a trip your watch or phone recorded, one press adds it too. The roads and trails you use most glow the brightest. Your activities stay on your device.
- **Find routes you have not travelled.** If you add your own activities to Polku, it can suggest trails and roads you haven’t been on yet.
- **Personal climb times.** If you’ve been up a climb before in the same sport and those trips are in Polku, the profile shows your best time, even if the route itself is new. From the third time on, it also shows how long the climb usually takes you.
- **Round trips on the water.** Round trips work on the water too, for example along the shore or round a lake. Of the ones about as long as you asked for, the first is the one that crosses the fewest shipping lanes.
- **Comparing the suggestions.** Press Compare to see side by side how the routes differ, for example in how hard the trails are, how much forest and shore there is, street lights and traffic. The map shows where. If none of them feels right, press More routes.
- **Changing a suggestion.** If a suggestion is almost right, pull it on the map by its letter. The route then goes through the place where you let go, and its distance, time and profile are worked out again.
- **Frequently visited places and routes.** With your activities on the map, press a spot where you’ve been, and you see how often and when. The card that opens also shows the two trips you do most often there, and one press turns either of them into your route.

### What Polku checks on your route

- **Water and shops along the way.** On a finished route you see the drinking water, shelters, food shops and toilets near it, in the order you come to them and with the time you’ll be there. If there’s a stretch of more than five kilometres with no water or shop on the map, you see that too and know where to fill your bottles.
- **Official weather warnings.** In addition to worldwide weather forecasts, Polku checks official weather warnings in the US, Canada, Finland, Sweden, Norway, Germany, Austria, France and Ireland. It compares warnings with your route and estimated arrival times and tells you when official warnings cannot be checked.
- **Roads and traffic.** Alerts tells you about the busy roads on your route, and in Finland also about road works, accidents, closed roads and slippery surfaces.
- **Areas closed for wildlife.** In Switzerland, Norway and Sweden you see if an area is closed for nesting birds or other wildlife on the day you’re there.
- **Dark stretches.** If part of the trip is after dark, you see how long that part is and how much of it is lit.
- **Shops that are open when you get there.** If a shop’s opening hours are on the map, you see whether it’s open when you arrive, except on public holidays. This works in Finland and ten other countries in Europe.
- **Steep and technical parts.** You’ll know in advance about steep climbs and descents, steps, technical trails and paths where bikes aren’t allowed.
- **Known and estimated surfaces.** Nobody has mapped the surface of every path. You see how much of your route’s surface is on the map, how much Polku has estimated and how much nobody knows.
- **Legs without a route.** If Polku can’t find a way for some part of the route, it draws a dashed straight line there, and Alerts tells you why.

### Marked routes and places to stop

- **Marked routes near you.** In Finland, Sweden, Norway and Estonia, Marked routes lists the marked routes near you for your sport, such as hiking or mountain bike routes. In Finland it also has the official routes from LIPAS, the national register of sports facilities.
- **A marked route as your own.** You can take an official route just as it is, or make it part of your own.
- **Lean-tos and huts.** The map also shows good places to stop, such as lean-tos, huts and campfire sites.
- **The nearest water or shelter.** Open Search, and the nearest drinking water, shelter, food or toilet is one press away, with nothing to type. While you’re adding the next place to your route, Polku looks near the end of the route.
- **Other places on the map.** You can also find campsites, drinking water, swimming spots, toilets and bike parking. When you zoom in, shops, cafés, restaurants and pharmacies show up as well.

### Trains and buses

- **Trains on the map.** Turn on Trains in Layers and you see the trains moving on the map in Finland and Norway. Tap one for its route, its stops and whether it’s late. In Norway about one train in four doesn’t send its position, so it isn’t on the map.
- **Station timetables.** Tap a railway station in Finland or Norway and you see its departures and arrivals, their tracks and any delays.
- **Buses and trams.** Tap a bus or tram stop in Finland and you see the next departures, for other days too. A few stops have no timetable. The times are the timetable’s, so Polku doesn’t know about delays. FlixBus isn’t included.
- **Back by train.** In Finland and Norway, tap a station near your route, and you see the next direct train back to near where you started, from the time you’ll be there. Polku doesn’t look for journeys with a change.
- **Timetables offline.** Bus and tram stops you’ve opened work without a connection too. If you’ve saved an offline map in Finland, all the others do as well. Train timetables need a connection.

### Winter

- **Winter routes.** You see which paths are ploughed, and where the ski tracks, skating routes and snowmobile routes go.
- **Snow depth.** You can check how deep the snow is, from the forecast and from the Finnish Meteorological Institute’s measurements.
- **Ice.** You can look at the sea ice and the ice roads, and Alerts tells you if your route goes through a place that’s mapped as thin ice. Polku doesn’t know whether the ice will hold.
- **Snow on your way.** Snow slows you down, and Polku counts that in your travel time. New snow in the forecast turns the landscape white on the map too.
- **Avalanche danger.** In Europe’s forecast regions you see the day’s avalanche danger. On a winter hike, Alerts tells you which parts of your route are on or below the slopes the bulletin names. The bulletin is for a whole region, so judging a single slope is always up to you.
- **Pistes, lifts and mountain huts.** Pistes, lifts, ski touring routes and mountain huts are on the map all over the world.

### Without a connection

- **Along your route.** You can save the map, the terrain and the forecast along your route, and you see the size of the download first.
- **A whole region.** Download an area directly from the map, including selected official maps: Finland’s terrain map, Norway’s Norgeskart and Sjøkart, USGS Topo, France’s Plan IGN, Austria’s basemap.at, the official maps of Germany and Spain, and maps of Queensland and Tasmania. In Finland you can also download the terrain and routing data of the whole country.
- **New routes too.** Save the routing data and you can plan new routes offline as well. For all of Finland it’s 127 MB.
- **A test at home.** Before you leave, you can check at home what will still work when there’s no signal.
- **Official maps offline.** You can also keep the official maps of Norway, France, Austria, Germany, Spain, the United States, Queensland and Tasmania on your device.
- **Pausing a download.** You can pause a big download and go on with it later, even if you’ve reloaded the page in between.

### Saving, sharing and files

- **Your routes.** You see a picture of every route you’ve saved, and the last ten you didn’t save are kept too.
- **A link to share.** Send a friend a link, and they get your route with its departure time, or just a single spot, on their own map.
- **To your watch or bike computer.** Pick your watch or bike computer, and Polku makes a file that suits it, whether it’s a Garmin, Wahoo, Suunto, COROS, Polar or Karoo.
- **Files from other apps.** You can open GPX, KML, FIT and TCX files from other apps, and several GPX or KML files at once.
- **Turn directions.** The file for a Garmin, Suunto or Wahoo also tells you where to turn, with the names of the streets and trails.
- **A route from your watch’s track.** If you’ve recorded a track with a watch, Polku can put it on the paths it goes along, and then you see their surfaces as well.
- **Earlier versions.** If you change your mind about a saved route, you can go back to the original or to one of up to five earlier versions.
- **The whole plan in a file.** Save a route as a GPX file, and when you open it in Polku later everything is still there: the stops, the sports, the areas to avoid and the departure time. You can also move all your routes and settings to another device in one file.
- **Example routes.** If you’d like to see what a finished route looks like, open one of the four examples, such as the hike in Koli or the paddle in Helsinki.
- **Polku on your home screen.** Polku works in the browser, but you can also install it with an icon of its own. On Android you can then open a route in it straight from another app.

### Easier to see and use

- **High contrast.** For bright sunlight there’s a view with thicker trails and clearer buttons and text.
- **Dark colours.** In the evening you can switch to dark panels and a night map.
- **Only the map.** One press hides the menus and buttons when you just want to look at the map. Up close the route’s line opens so that you see the trail inside it.
- **With the keyboard.** You can move the map and draw a route with the keyboard alone.
- **Less motion.** If you’ve asked for less motion in your device’s settings, the weather on the map stays still.

<!-- /features -->
