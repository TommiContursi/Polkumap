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

### Weather where you’ll be, when you’ll be there

Polku works out when you’ll reach each part of your route and shows the forecast for that place and time, up to 10 days ahead. A headwind slows you down and a tailwind helps, so Polku counts the wind in your travel time too. What if you left an hour later? Drag the hours of the day back and forth under your route, and you see how the rain, the wind and the dark move along the way. You can also say when you want to be there, and Polku tells you when to set off.

### Alerts on your route before you set off

Alerts goes through your route and tells you what’s on it at the time you’ll be there: for example weather warnings, fallen trees, road works, shooting ranges or rough water. You can go round many of these by pressing Avoid it. If a source doesn’t answer, you’ll see that too, so you know what’s left to check yourself.

### Routes across lakes, rivers and the sea

Plan a route for a sea kayak, a canoe or a SUP, or for an open-water swim. Polku goes round reeds, mapped rocks and shallows, crosses shipping lanes straight, and shows you where to carry your boat round dams and rapids. It also estimates the waves from the wind, so you can see in advance which crossing might be too rough for your craft. The water routes work anywhere in the world. The route doesn’t take currents or tides into account, so check those yourself.

### One trip, many sports

Cycle to the shore, paddle to an island and continue on foot, all on one route. Each leg has its own route style and speed, and the times include the changeovers as well. If the route would leave your bike or boat somewhere you don’t come back to, Polku warns you.

### Detailed terrain and trail maps

You can see what kind of trail is waiting for you before you leave home. The colours show how hard a trail is to ride or to climb, and the arrows point uphill. Press 3D and the hills rise, lit by the sun at the hour you choose.

- **MTB and uphill difficulty.** S0− is the easiest trail and S6 the hardest. Climbs have a scale of their own, from ↑S0 to ↑S5, so you can guess beforehand where you’ll be pushing the bike.
- **Trail details.** Tap a trail to see how wide and how easy to follow it is, and whether it’s wet, overgrown or blocked by a fallen tree, as long as somebody has mapped it.
- **Where you are.** Show my location finds you on the map and follows you as you go.
- **Official maps.** You can switch to the official topographic map of the country you’re looking at, for example in Norway, Switzerland or Japan.
- **Finland’s own terrain.** In Finland the map also has the National Land Survey’s bogs, rock, stones and buildings.
- **The shape of the land.** Hillshade and contour lines make the shape of the land easy to read, and when you zoom in the lines are 1 m apart.
- **Sun and shadows.** You can see where hills, trees and buildings cast their shadows at each hour, which helps if you’d like to have your coffee break in the sun.
- **3D view.** The 3D button raises the hills, and the buildings stand up at their mapped or estimated heights. When you zoom all the way out, the map turns into a globe.
- **Lit streets and trails.** If you’re out after dark, you can see which streets and trails have lights, which don’t, and where nobody has mapped it.
- **Cycleways.** You can make the cycleways stand out from the other streets, and the line tells you whether they’re paved. In the cycling sports, paths where bikes aren’t allowed are marked in red.
- **Hiking difficulty.** Tap a hiking trail to see its hiking grade, from T1 to T6, if somebody has mapped it.
- **Forests and bogs.** In Finland, Sweden, Norway and Estonia the map can show whether a forest is coniferous, mixed or deciduous. In Finland it also tells the different kinds of bog apart.
- **Gates, fences and fords.** Gates, barriers, fences, fords and boardwalks are on the map too, and the colour of a gate tells you who can go through.
- **Property boundaries.** You can see where one property ends and the next begins in Finland, Norway, Austria, Czechia, Estonia, France and the Netherlands.
- **Aerial photos.** Sometimes a photo tells you more than a map. You choose which names, roads, trails and borders are drawn on top of it, if any.
- **Steep slopes.** You can colour slopes of 30° or more anywhere in the world, so the steepest sides of a fell are easy to see in advance.
- **Search.** You can look up places, lean-tos and huts, and in Finland also the official routes, 11 kinds from nature trails to ski tracks. You can also paste in coordinates, as degrees, UTM or MGRS, or a plus code.
- **Extra layers in the US.** In the United States the map can also show public lands by who manages them, the uses the Forest Service allows on its trails, and the wildfires mapped right now.
- **Improving the map.** The trails come from OpenStreetMap, which anyone can add to. Polku can mark the paths that have no surface or MTB grade yet, and from any path or place you can go to OpenStreetMap to correct it or to see how it has changed over the years.

### Planning and changing your route

Tap the map where you want to go, and the route follows the trails from point to point. You can drag the line from any spot to change it, or draw with your finger along the paths you have in mind. The distance, the time and your arrival stay at the bottom of the map.

- **Route styles.** Each sport has its own route styles, such as flowing trails, technical riding or nature paths. You can also choose the terrain and surface you’d like, and whether to avoid climbs and big roads.
- **Avoid an area.** If there’s a place you’d rather stay away from, draw round it on the map and compare the new route with the old one before you take it.
- **Elevation profile.** The profile shows where the climbs are, and you can colour it by gradient, surface, trail width or the weather.
- **Breaks and nights.** Add a break or a night on the way. A night splits the trip into days, each with its own distance, climbing and time, and Polku finds the lean-tos, huts and campsites close to where you’ll sleep.
- **Anywhere in the world.** You can plan a route anywhere in the world, next summer’s trip to the Alps as easily as tonight’s ride from home.
- **Ways to draw.** A route can go along the paths from point to point, follow the paths you trace with your finger, go straight where there’s no path, or cross the water. If you put a point far from any path, such as on a hilltop, Polku tells you how far it is and can take the route straight there.
- **Alternative routes.** For any part of the route you can ask for up to two other ways to the same place. You see how much longer each one is and how much of it is trail, and you can always go back to the route you had.
- **Waypoints.** Every waypoint has a card of its own. There you can name it, stop for a break or the night, or change the sport from there on.
- **Your own speed.** You can set your own speed for each sport, and the times and the weather follow it. If you’ve added your activities and you’ve done the route before, Polku also tells you how long it usually takes you.
- **Trails to avoid.** The route can keep off trails that are hard to see, overgrown or muddy, and off fallen trees. After rain it can also steer clear of mud and wet roots.
- **Ways marked private.** Routes keep off roads and paths marked as private. If you’re allowed to use one of them, you can let the route take the short cut.
- **Ferries.** A route usually goes round by land, but you can also let it take a ferry. The crossing gets a time of its own. Polku doesn’t know the timetables, so check those yourself, but in Finland Alerts tells you if the ferry isn’t running at the moment.
- **Any road or trail.** Tap a road, a trail or a cycleway, and you get the whole of it at once: its length, climbing, elevation profile and surface.
- **What the route is made of.** The finished route’s card tells you how much of it is trail, gravel or asphalt. Pick one of them, and those stretches light up on the map.
- **Highlights.** A finished route has up to four highlights on its profile, such as the hardest climb, a lake on the way or the place where it gets dark. Swipe through them and the map moves along.
- **A flight over your route.** Fly takes you along the finished route in 3D in a minute and a half at most. It’s lit as it will be when you’re there, so you also see where the sun will be low.
- **Routes on your own device.** If you choose On this device in the settings, your routes on land are worked out on your own phone or computer, and their points aren’t sent to any routing server.

### Following your route

When it’s time to set off, press Go on your phone. You see in big figures how far there is to go, how much climbing is left and when you’ll arrive. After the first few minutes, the arrival time is worked out from the pace you’re actually going at.

- **What’s next.** You see the next turn and the next place on the way, such as a ford, a shelter, drinking water or a point you’ve named. If rain, a headwind or the dark is less than an hour away, you see that too.
- **Back to the route.** If you stray off the route, an arrow points towards it and you see how far away it is. Press Route from here, and Polku draws you a way back.
- **If you need help.** While you’re following a route, pull up the card at the bottom of the screen and you’ll find your coordinates. You can send them to someone or call 112 from there, or 911 in the United States and Canada.
- **Without a connection.** If you’ve saved the area on your phone, you can follow your route without a connection too.
- **Keep the screen on.** With the phone locked, a web page can’t see where you are, so Polku can’t follow you until you unlock it. It doesn’t read the turns aloud or record your track. If you’d like to keep a track, use a watch for that.
- **From your computer to your phone.** If you’ve planned the route on a computer, press To your phone. It copies a link, which you can send to yourself and open on your phone.

### Weather on the map

Is that rain coming this way? Move the timeline and you see the rain, wind, clouds, thunder, temperature and snow for the next 48 hours. Once you’ve drawn a route, the same timeline also shows where you’ll be at each moment.

- **Moving water.** The water moves on the map too. At sea the waves and currents follow the forecast, on lakes Polku estimates the waves from the wind, and you see which way the rivers flow.
- **Wind on the route.** Along your route you see where you’ll have a headwind, a crosswind or a tailwind.
- **Rain and lightning now.** The radar shows where it’s raining right now, and in Finland you also see the lightning of the last hour.
- **Road weather cameras.** In Finland, the road weather cameras show what it looks like out there right now, and you can play back the last 24 hours.
- **Hour by hour.** The weather card goes through your trip hour by hour: how warm it feels, how hard the gusts are, when it rains and how high the waves may be where you’ll be then.
- **Best time to leave.** There’s a bar for each hour of the day, with the best time to leave marked, and one press takes you to it. You can say what matters to you, such as staying dry, daylight, a tailwind or cool air, and the best time changes with it. Polku doesn’t suggest an hour when thunder is forecast on your way or a severe official warning is in force there.
- **The other way round.** A headwind can turn into a tailwind if you go round the other way. Press Reverse under the day, and you see the same day with the route turned round, and whether there’s less headwind. Your own route stays as it is until you choose to use the new one.
- **Weather at places.** Towns and villages on the map can show their sky and temperature, and a tap opens the place’s own forecast.
- **Daylight.** Sunrise, sunset and twilight are worked out for the place and the day, also in the polar night and under the midnight sun.

### Lakes, rivers and the sea

Shades of blue show the depth of about 1,900 lakes in Finland, so the shallow bays stand out at once. At sea you see the depths, the fairways and the sea marks, in Finland and far beyond.

- **Route styles on water.** You can ask for a route that keeps near the shore, stays sheltered from the wind or goes straight across open water.
- **Sea marks.** Fairways, buoys and lights are on the map, and in Finland a tap tells you more about each of them.
- **Ships nearby.** In the northern Baltic you see the ships where they are right now, and a tap tells you a ship’s name, speed and destination.
- **Portages and locks.** The route takes you ashore to carry your boat round dams and rapids, and goes through locks by water.
- **Waves on your route.** Polku estimates the waves from the wind and from how much open water it has blown over. Alerts tells you where they may be too rough for your kayak, canoe or SUP.
- **Shallow water.** On the lakes that have been surveyed, the route keeps off water less than half a metre deep when the way round is short. You can also have the shallows highlighted on the map.
- **River flow.** In Finland and Sweden you see how much water flows at a measuring station near your route, and whether that’s high, normal or low for the date. In the United States, a paddling leg’s card lists the river gauges near the route.
- **Swimming across a fairway.** If you’re swimming, Alerts tells you about every boat fairway you’d cross.

### Route suggestions

If you haven’t got a particular destination in mind, Polku can suggest something. Say how far or how long you want to go and which way, and you get three routes to compare. They can come back to where you started or end somewhere else. Polku can’t suggest a trail that’s missing from OpenStreetMap.

- **Start into the wind.** On a bike ride you can start into the wind, so that it helps you on the way home.
- **By way of a café.** You can also have the route go through a place you pick on the map, such as a café or a lookout.
- **Where you’ve been.** Add your activities as GPX, FIT or TCX files, or as the whole zip you get from Strava or Garmin, and the map shows where you’ve been and which trails you haven’t tried yet. The ways you use most glow the brightest. Your activities stay on your device.
- **Trails that are new to you.** If you add your own activities to Polku, it can suggest trails and roads you haven’t been on yet.
- **Round trips on the water.** Round trips work on the water too, for example along the shore or round a lake. Of the ones about as long as you asked for, the first is the one that crosses the fewest shipping lanes.
- **Comparing the suggestions.** You can compare them by distance, time, climbing, how much of each one is trail and how much of it you’d do twice. If none of them feels right, ask for more.
- **Trips you do often.** With your activities on the map, press a spot where you’ve been, and you see how often and when. The card that opens also shows the two trips you do most often there, and one press turns either of them into your route.

### What Polku checks on your route

- **Water and shops along the way.** On a finished route you see the drinking water, shelters, food shops and toilets near it, in the order you come to them and with the time you’ll be there. You also see the longest stretch with no water or shop on the map, so you know where to fill your bottles.
- **Weather warnings.** You see the official weather warnings on your way in Finland, Sweden, Norway, Germany, Austria, France, Ireland, Canada and the United States.
- **Roads and traffic.** Alerts tells you about the busy roads on your route, and in Finland also about road works, accidents, closed roads and slippery surfaces.
- **Areas closed for wildlife.** In Switzerland, Norway and Sweden you see if an area is closed for nesting birds or other wildlife on the day you’re there.
- **Dark stretches.** If part of the trip is after dark, you see how long that part is and how much of it is lit.
- **Shops that are open when you get there.** If a shop’s opening hours are on the map, you see whether it’s open when you arrive, except on public holidays. This works in Finland and ten other countries in Europe.
- **Steep and technical parts.** You’ll know in advance about steep climbs and descents, steps, technical trails and paths where bikes aren’t allowed.
- **Known and estimated surfaces.** Nobody has mapped the surface of every path. You see how much of your route’s surface is on the map, how much Polku has estimated and how much nobody knows.
- **Legs without a route.** If Polku can’t find a way for some part of the route, it draws a dashed straight line there, and Alerts tells you why.

### Marked routes and places to stop

- **Marked routes near you.** In Finland, Marked routes lists the official routes near you for your sport, such as nature trails, mountain bike routes or paddling routes.
- **A marked route as your own.** You can take an official route just as it is, or make it part of your own.
- **Lean-tos and huts.** The map also shows good places to stop, such as lean-tos, huts and campfire sites.
- **Other places on the map.** You can also find campsites, drinking water, swimming spots, toilets and bike parking. When you zoom in, shops, cafés, restaurants and pharmacies show up as well.

### Winter

- **Winter routes.** You see which paths are ploughed, and where the ski tracks, skating routes and snowmobile routes go.
- **Snow depth.** You can check how deep the snow is, from the forecast and from the Finnish Meteorological Institute’s measurements.
- **Ice.** You can look at the sea ice and the ice roads, and Alerts warns you about thin ice.
- **Snow on your way.** Snow slows you down, and Polku counts that in your travel time. New snow in the forecast turns the landscape white on the map too.
- **Avalanche danger.** In Europe’s forecast regions you see the day’s avalanche danger, and when you zoom in, the slopes the bulletin warns about. The bulletin is for a whole region, so judging a single slope is always up to you.
- **Pistes, lifts and mountain huts.** Pistes, lifts, ski touring routes and mountain huts are on the map all over the world.

### Without a connection

- **Along your route.** You can save the map, the terrain and the forecast along your route, and you see the size of the download first.
- **A whole region.** If you don’t know yet where you’ll go, you can save a whole region, or even all of Finland.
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
- **Only the map.** One press hides the menus and buttons when you just want to look at the map.
- **With the keyboard.** You can move the map and draw a route with the keyboard alone.
- **Less motion.** If you’ve asked for less motion in your device’s settings, the weather on the map stays still.

<!-- /features -->
