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

### Three good loops, wherever you start

Pick a start and a distance. Polku goes through every road and trail around it, tries hundreds of loops on them, sometimes thousands, and suggests the best three that really are different from each other. For a mountain bike it looks for as much trail as it can find, for a gravel bike dirt roads and for a road bike tarmac. If one of the three is almost right, drag it on the map until it is, and on a bike you can also ask to start into the wind, so that it helps you home.

### Two hours to spare and no plan

Choose how much time you’ve got, and the map lights up the roads and trails you can reach and still get back from in time. Every hill and surface counts, and so does your own speed, so a lean-to on the far side of a bog can stay dark even if it’s very close as the crow flies. Tap a lit trail and Polku makes you a route there.

### The trails I haven’t been on yet

Strava and Garmin will both send you your whole activity history as a single zip file. Add it to Polku, and every road and trail you’ve been on starts to glow on the map. Then ask for a loop from where you usually start, and Polku uses the trails that are still dark wherever it can. For each suggestion you see how much of it is new to you. Your history stays on your own device, because that’s where all of this is worked out.

### Fly your route before you go

When your route is finished, you can fly over the whole of it. The hills rise around you, the route stands up from the ground as a see-through wall, and the nearest peaks and lakes are labelled. You can stop anywhere to see what time you’d be there and whether it’d be sunny or raining. It’s fun just to watch, but it also gives you a pretty good idea of the day ahead.

### The weather where you’ll be by then

An ordinary forecast tells you whether it’ll rain at Koli in the afternoon, but not which part of your route you’ll be on when it does. Polku works out when you’ll be at each part of the route and shows you the weather you’ll have there. Change when you leave, and you can see straight away whether you’d beat the rain, where you’d have a headwind and whether it’d get dark on the way.

### Where to wait for the northern lights

Polku can also show you where it’s dark enough to see the stars. In the centre of Helsinki you’d see a couple of hundred on a clear night with no moon, and in the wilderness of eastern Lapland close to 4,000. Turn on the clouds as well, and stars stay on the map only where the sky is clear at the time you’ve chosen. Polku can’t forecast the northern lights, but at least you’ll know where to wait for them.

### What will the waves be like when I get there?

A wind of eight metres per second behind an island is nothing like the same wind on open water. Polku measures from the map how much open water the wind has had to work on, and estimates the waves for when you’ll be making the crossing. On the open sea, the waves come from the sea forecast.

### Could I ride up that?

OpenStreetMap often tells you how hard a trail is to ride, but much less often how hard it is to pedal up. Polku estimates that from the shape of the ground, even where nobody has graded the trails. It has no idea how slippery the roots are today. To see the colours in the picture, open Layers and choose Uphill under Trail colours.

### By bike to the shore, by kayak to the island

You can plan a day like that from start to finish as one route, and still fit in a run on the island. Each leg goes at its own speed, and Polku remembers where you left the bike.

### What might I run into on the way?

When your route is finished, Polku looks along it for things worth knowing before you go. You’d probably think of thunder or a steep hill yourself, but a shooting range on your way, or a Swedish island that’s closed for nesting birds when you get there, might not occur to you. If a source doesn’t answer, Polku tells you that too.

### Detailed terrain and trail maps

You can see what kind of trail is waiting for you before you leave home. Trails can be coloured by how hard they are to ride or to climb, and the arrows point uphill. Press 3D and the hills rise, lit by the sun at the hour you choose.

- **MTB and uphill difficulty.** S0− is the easiest trail and S6 the hardest. Climbs have a scale of their own, from ↑S0 to ↑S5, so you can guess beforehand where you’ll be pushing the bike.
- **Trail details.** Tap a trail to see how wide and how easy to follow it is, and whether it’s wet, overgrown or blocked by a fallen tree, as long as somebody has mapped it.
- **Where you are.** Show my location finds you on the map and follows you as you go.
- **Official maps.** You can switch to the official topographic map of the country you’re looking at, for example in Norway, Switzerland or Japan.
- **Finland’s own terrain.** In Finland the map also has the National Land Survey’s bogs, rock, stones and buildings.
- **The land in Sweden, Norway and Estonia.** In Sweden, Norway and Estonia you see the names of islets, bogs, capes, hills and valleys, and also power lines, masts, dams, car parks, and the stones and rapids in the water. Tap a power line or a mast, for example, and you see what it is. These aren’t saved with an offline map yet.
- **Trails that are missing.** In Finland the map also shows, as thin dashed lines, trails that are in the National Land Survey’s data but not in OpenStreetMap. Routes don’t follow them.
- **The shape of the land.** Hillshade and contour lines make the shape of the land easy to read, and when you zoom in the lines are 1 m apart.
- **Sun and shadows.** The map can show where hills, trees and buildings cast their shadows at each hour, which helps if you’d like to have your coffee break in the sun.
- **3D view.** The 3D button raises the hills, and the buildings stand up at their mapped or estimated heights. When you zoom all the way out, the map turns into a globe.
- **Lit streets and trails.** If you’re out after dark, you can see which streets and trails have lights, which don’t, and where nobody has mapped it.
- **Cycleways.** You can make the cycleways stand out from the other streets, and the line tells you whether they’re paved. In the cycling sports, paths where bikes aren’t allowed are marked in red.
- **Hiking difficulty.** Tap a hiking trail to see its hiking grade, from T1 to T6, if somebody has mapped it.
- **Forests and bogs.** In Finland, Sweden, Norway and Estonia the map can show whether a forest is coniferous, mixed or deciduous. In Finland it also tells the different kinds of bog apart.
- **Gates, fences and fords.** Gates, barriers, fences, fords and boardwalks are on the map too, and the colour of a gate tells you who can go through. A gate that’s locked for cars looks closed even if you can get through on foot or by bike, so tap it to see.
- **Property boundaries.** You can see where one property ends and the next begins in Finland, Norway, Austria, Czechia, Estonia, France and the Netherlands.
- **Aerial photos.** Sometimes a photo tells you more than a map. You choose which names, roads, trails and borders are drawn on top of it, if any.
- **Steep slopes.** You can colour slopes of 30° or more anywhere in the world, so the steepest sides of a fell are easy to see in advance.
- **Search.** You can look up places, lean-tos and huts, and in Finland also the official routes, 11 kinds from nature trails to ski tracks. Search finds Polku’s own map layers and settings too. You can also paste in coordinates, as degrees, UTM or MGRS, or a plus code.
- **Extra layers in the US.** In the United States the map can also show public lands by who manages them, the uses the Forest Service allows on its trails, and the wildfires mapped right now.
- **Improving the map.** The trails come from OpenStreetMap, which anyone can add to. Polku can mark the paths that have no surface or MTB grade yet, and from any path or place you can go to OpenStreetMap to correct it or to see how it has changed over the years.

### Planning and changing your route

Tap the map where you want to go, and the route follows the trails from point to point. You can drag the line from any spot to change it, or draw with your finger along the paths you have in mind. The distance, the time and your arrival stay at the bottom of the map.

- **Route styles.** Each sport has its own route styles, such as flowing trails, technical riding or nature paths. You can also choose the terrain and surface you’d like, and whether to avoid climbs and big roads.
- **Avoid an area.** If there’s a place you’d rather stay away from, draw round it on the map and compare the new route with the old one before you take it.
- **Elevation profile.** The profile shows where the climbs are, and you can colour it by gradient, by how hard the trail is or by the wind, for example. Pull it up and you also see the surface, the rain, the daylight and the temperature in rows underneath.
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

### Following your route

When it’s time to set off, press Go on your phone. You see in big figures how far there is to go, how much climbing is left and when you’ll arrive. After the first few minutes, the arrival time is worked out from the pace you’re actually going at.

- **What’s next.** You see the next turn and the next place on the way, such as a ford, a shelter, drinking water or a point you’ve named. If rain, a headwind or the dark is less than an hour away, you see that too.
- **Back to the route.** If you stray off the route, an arrow points towards it and you see how far away it is. Press Route from here, and Polku draws you a way back.
- **If you need help.** Where you are · 112 shows your place in the form the emergency services use, the nearest road a car can reach and, in Finland, the municipality you’re in. You can also call the emergency number or send your place from there. It’s always in the menu, even when you’re not following a route.
- **Without a connection.** If you’ve saved the area on your phone, you can follow your route without a connection too.
- **Your trip is kept.** When you finish, the way you went is kept in Where you’ve been. It stays on your own device. The track has a gap wherever the phone was locked.
- **Keep the screen on.** With the phone locked, a web page can’t see where you are, so Polku can’t follow you until you unlock it. It doesn’t read the turns aloud either.
- **From your computer to your phone.** If you’ve planned the route on a computer, press Share and then To your phone. It copies a link, which you can send to yourself and open on your phone.

### Weather on the map

Is that rain coming this way? Move the timeline and you see the rain, wind, clouds, thunder, temperature and snow for the next 48 hours. Once you’ve drawn a route, the same timeline also shows where you’ll be at each moment.

- **Moving water.** The water moves on the map too. At sea the waves and currents follow the forecast, on lakes Polku estimates the waves from the wind, and you see which way the rivers flow.
- **Dark sky.** You can see where town lights hide the stars and where they don’t. With the clouds on too, stars stay on the map only where the sky is both dark and clear.
- **The whole day in one picture.** The weather on your way is one picture over the hills of your own route: the sky, the light, the rain, the wind and the temperature from start to finish. Slide your finger along it, and you see what the weather’s like at that moment and where on the map you’ll be. Up to three things worth knowing, such as thunder, a headwind or the dark, are marked on the picture.
- **Rain and lightning now.** The radar shows where it’s raining right now, and in Finland you also see the lightning of the last hour.
- **Road weather cameras.** In Finland, the road weather cameras show what it looks like out there right now, and you can play back the last 24 hours.
- **Hour by hour.** The weather card goes through your trip hour by hour: how warm it feels, how hard the gusts are, when it rains and how high the waves may be where you’ll be then.
- **Best time to leave.** There’s a bar for each hour of the day, with the best time to leave marked, and one press takes you to it. You can say what matters to you, such as staying dry, daylight, a tailwind or cool air, and the best time changes with it. Polku doesn’t suggest an hour when thunder is forecast on your way or a severe official warning is in force there.
- **Your stops and your hours.** Few trips go without a single stop. Once your earlier trips are in Polku, it also tells you when you’d be there with your usual stops, and knows the hours you tend to go. If the weather’s much better at some other time, it suggests that instead. This is worked out on your own device too.
- **The other way round.** A headwind can turn into a tailwind if you go round the other way. Press Reverse under the day, and you see the same day with the route turned round, and whether there’s less headwind. Your own route stays as it is until you choose to use the new one.
- **Weather at places.** Towns and villages on the map can show their sky and temperature, and a tap opens the place’s own forecast.
- **Daylight.** Sunrise, sunset and twilight are worked out for the place and the day, also in the polar night and under the midnight sun.

### Lakes, rivers and the sea

Shades of blue show the depth of about 1,900 lakes in Finland, so the shallow bays stand out at once. At sea you see the depths, the fairways and the sea marks, in Finland and far beyond.

- **Waves on a lake.** Tap a lake and you see how high the waves are there and which way it’s calmer. In the cold months it also tells you whether the lake may be frozen. Polku doesn’t know whether the ice will hold.
- **Route styles on water.** You can ask for a route that keeps near the shore, stays sheltered from the wind or goes straight across open water.
- **Sea marks.** Fairways, buoys and lights are on the map, and in Finland a tap tells you more about each of them.
- **Ships nearby.** In the northern Baltic you see the ships where they are right now, and a tap tells you a ship’s name, speed and destination.
- **Portages and locks.** The route takes you ashore to carry your boat round dams and rapids, along paths and quiet roads and round the houses. It goes through locks by water.
- **Waves on your route.** On Europe’s open sea the waves come from a sea forecast, swell included. On lakes and among islands Polku estimates them from the wind and the length of open water. Alerts tells you where they may be too rough for your kayak, canoe or SUP.
- **Shallow water.** On the lakes surveyed in Finland and in Norway’s sea, the route keeps off water less than half a metre deep when the way round is short. In Finland it goes round rocks under the surface in the same way. A swimming route doesn’t avoid shallow water or rocks under the surface.
- **River flow.** If you’re paddling a river in Finland or Sweden and there’s a measuring station near you on it, you see how much water is flowing and whether that’s usual for the date. In the United States, a paddling leg’s card lists the river gauges near the route.
- **Swimming across a fairway.** If you’re swimming in Finland, Alerts tells you about every boat fairway you’d cross.

### Route suggestions

If you haven’t got a particular destination in mind, Polku can suggest something. Say how far or how long you want to go, and you get up to three routes that differ from each other. They can come back to where you started or end somewhere else. Polku can’t suggest a trail that’s missing from OpenStreetMap.

- **How far can I go?.** Give a time, and all the roads and trails you can reach by land light up. Tap a lit trail and you have a route there. It doesn’t count the wind, stops or ferries.
- **Start into the wind.** On a bike ride you can start into the wind, so that it helps you on the way home. If you’re only going one way, choose With the wind.
- **By way of a café.** You can also have the route go through a place you pick on the map, such as a café or a lookout.
- **Where you’ve been.** Add your activities as GPX, FIT or TCX files, or as the whole zip you get from Strava or Garmin, and the map shows where you’ve been and which trails you haven’t tried yet. When you open a trip your watch or phone recorded, one press adds it too. The ways you use most glow the brightest. Your activities stay on your device.
- **Trails that are new to you.** If you add your own activities to Polku, it can suggest trails and roads you haven’t been on yet.
- **Your own times on climbs.** If you’ve been up a climb before in the same sport and those trips are in Polku, the profile shows your best time, even if the route itself is new. From the third time on, it also shows how long the climb usually takes you.
- **Round trips on the water.** Round trips work on the water too, for example along the shore or round a lake. Of the ones about as long as you asked for, the first is the one that crosses the fewest shipping lanes.
- **Comparing the suggestions.** Press Compare to see side by side how the routes differ, for example in how hard the trails are, how much forest and shore there is, street lights and traffic. The map shows where. If none of them feels right, press More routes.
- **Changing a suggestion.** If a suggestion is almost right, pull it on the map by its letter. The route then goes through the place where you let go, and its distance, time and profile are worked out again.
- **Trips you do often.** With your activities on the map, press a spot where you’ve been, and you see how often and when. The card that opens also shows the two trips you do most often there, and one press turns either of them into your route.

### What Polku checks on your route

- **Water and shops along the way.** On a finished route you see the drinking water, shelters, food shops and toilets near it, in the order you come to them and with the time you’ll be there. If there’s a stretch of more than five kilometres with no water or shop on the map, you see that too and know where to fill your bottles.
- **Weather warnings.** You see the official weather warnings on your way in Finland, Sweden, Norway, Germany, Austria, France, Ireland, Canada and the United States.
- **Roads and traffic.** Alerts tells you about the busy roads on your route, and in Finland also about road works, accidents, closed roads and slippery surfaces.
- **Areas closed for wildlife.** In Switzerland, Norway and Sweden you see if an area is closed for nesting birds or other wildlife on the day you’re there.
- **Dark stretches.** If part of the trip is after dark, you see how long that part is and how much of it is lit.
- **Shops that are open when you get there.** If a shop’s opening hours are on the map, you see whether it’s open when you arrive, except on public holidays. This works in Finland and ten other countries in Europe.
- **Steep and technical parts.** You’ll know in advance about steep climbs and descents, steps, technical trails and paths where bikes aren’t allowed.
- **Known and estimated surfaces.** Nobody has mapped the surface of every path. You see how much of your route’s surface is on the map, how much Polku has estimated and how much nobody knows.
- **Legs without a route.** If Polku can’t find a way for some part of the route, it draws a dashed straight line there, and Alerts tells you why.

### Marked routes and places to stop

- **Marked routes near you.** In Finland, Sweden, Norway and Estonia, Marked routes lists the marked routes near you for your sport, such as hiking or mountain bike routes. In Finland it also has the official routes from LIPAS, the national register of sports places.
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
- **A whole region.** If you don’t know yet where you’ll go, you can save the area on your screen. In Finland you can also download the terrain and routing data of the whole country or a part of it, such as Southern Finland.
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
