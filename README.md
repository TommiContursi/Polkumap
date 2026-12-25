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

Polku works out when you’ll reach each part of your route and shows the forecast for that place and time, up to 10 days ahead. A headwind slows you down and a tailwind helps, so the wind counts in your travel time too. What if you left an hour later? Best time to leave compares the hours of the day for you. You can also say when you want to be there, and Polku tells you when to set off.

### Alerts on your route before you set off

Alerts goes through your route and tells you what’s on it at the time you’ll be there: for example weather warnings, fallen trees, road works, shooting ranges or rough water. You can go round many of these by pressing Avoid it. If a source doesn’t answer, you’ll see that too, so you know what’s left to check yourself.

### Routes across lakes, rivers and the sea

Plan a route by sea kayak, canoe or SUP, or for an open-water swim. Polku goes round reeds, mapped rocks and shallows, crosses shipping lanes directly and carries round dams and rapids. It also estimates the waves for your craft from the wind, so you can see in advance which crossing might get rough. The water routes work anywhere in the world.

### One trip, many sports

Cycle to the shore, paddle to an island and continue on foot, all on one route. Each leg has its own route style and speed, and the changeovers are in the schedule as well. If your bike or boat would be left somewhere you don’t come back to, Polku warns you about it.

### Detailed terrain and trail maps

What kind of trail is it, and could you ride up it too? A trail’s colour tells you how hard it is to ride, and the arrows how hard it is to climb. When you tilt the map, the hills rise and the sun lights them for the hour you choose.

- **MTB and uphill difficulty.** The colours go from the easiest path (S0−) to the hardest (S6), and climbs have a scale of their own, from ↑S0 to ↑S5.
- **Trail details.** Tap a trail to see how wide and how easy to follow it is, and whether it’s wet, overgrown or blocked by a fallen tree, as long as somebody has mapped it.
- **Official maps.** You can switch to the official topographic map of the country you’re looking at, for example in Norway, Switzerland or Japan.
- **Finland’s own terrain.** In Finland the map also has the National Land Survey’s bogs, rock, stones and buildings.
- **The shape of the land.** Hillshade and contour lines make the shape of the land easy to read, and when you zoom in the lines are 1 m apart.
- **Sun and shadows.** You can also see where hills, trees and buildings cast their shadows at each hour, which helps when you’re choosing a place for a break or a photo.
- **3D view.** The 3D button raises the hills, and the buildings stand up at their mapped or estimated heights. When you zoom all the way out, the map turns into a globe.
- **Lit streets and trails.** If you’re out after dark, you can see which streets and trails have lights, which don’t, and where nobody has mapped it.
- **Cycleways.** You can make the cycleways stand out from the other streets, and the line tells you whether they’re paved. Paths where bikes aren’t allowed are marked in red.
- **Hiking difficulty.** If you’re hiking, you can colour the trails by their hiking grade instead, from T1 to T6.
- **Forests and bogs.** In Finland, Sweden, Norway and Estonia the map can show whether a forest is coniferous, mixed or deciduous. In Finland it also tells the different kinds of bog apart.
- **Gates, fences and fords.** Gates, barriers, fences, fords and boardwalks are on the map too, and the colour of a gate tells you who may pass.
- **Property boundaries.** You can see where one property ends and the next begins in Finland, Norway, Austria, Czechia, Estonia, France and the Netherlands.
- **Aerial photos.** Sometimes a photo tells you more than a map. You choose which names, roads, trails and borders are drawn on top of it, if any.
- **Steep slopes.** You can colour slopes of 30° or more anywhere in the world, so the steepest sides of a fell are easy to see in advance.
- **Search.** You can look up places, marked routes, lean-tos and huts, or paste in coordinates, whether they’re plain degrees, UTM, MGRS or a plus code.
- **Extra layers in the US.** In the United States the map can also show public lands by who manages them, the uses the Forest Service allows on its trails, and the wildfires mapped right now.
- **Improving the map.** The trails come from OpenStreetMap, which anyone can add to. Polku can mark the paths that have no surface or MTB grade yet, and from any path or place you can go to OpenStreetMap to correct it or to see how it has changed over the years.

### Planning and changing your route

Tap the map where you want to go, and the route follows the trails from point to point. You can drag the line from any spot to change it, or draw along the paths you have in mind with your finger. The distance, the time and your arrival stay in sight at the foot of the map.

- **Route styles.** Each sport has its own route styles, so you can ask for example for flowing trails, technical riding, paved roads or nature paths.
- **Avoid an area.** If there’s a place you’d rather stay away from, draw round it on the map and compare the new route with the old one before you take it.
- **Elevation profile.** The profile shows where the climbs are, and you can colour it by gradient, surface, trail width or the weather.
- **Breaks and nights.** Add a break or a night on the way, and Polku finds the lean-tos, huts and campsites close to where you’ll sleep.
- **Anywhere in the world.** Routes, speeds and route styles work the same way in every country, so you can plan next summer’s trip to the Alps as easily as tonight’s ride from home.
- **Three ways to draw.** A route can follow the paths, follow the line you draw with your finger, or go straight where there’s no path. If you put a point far from any path, such as on a hilltop, Polku tells you how far it is and can take the route straight there.
- **Alternative routes.** For any part of the route you can ask for up to two other ways to the same place. You see how much longer they are and how much of them is trail, and the way you had stays to go back to.
- **Waypoints.** Every waypoint has a card of its own. There you can name it, stop for a break or the night, or change the sport from there on.
- **Trips of several days.** When you add a night, the trip is split into days, and each day gets its own distance, climbing, time and breaks. You decide when to go on in the morning.
- **Your own speed.** You can set your own speed for each sport, and the times and the weather follow it. If you’ve added your activities and been along the route before, Polku also tells you how long it usually takes you.
- **Trails to avoid.** The route can keep off trails that are hard to see, overgrown or muddy, and off fallen trees. After rain it can also steer clear of mud and wet roots.
- **Private roads.** Routes keep off ways marked as private. If you may use one of them, you can let the route take the short cut.
- **Ferries.** A route usually goes round by land, but you can also let it take a ferry. The crossing gets a time of its own. Polku doesn’t know the timetables, so check those yourself.
- **Any road or trail.** Tap a road, a trail or a cycleway, and you get the whole of it at once: its length, climbing, elevation profile and surface.
- **What the route is made of.** The finished route’s card tells you how much of it is trail, gravel or asphalt. Pick one of them, and those stretches light up on the map.
- **Highlights.** A finished route has up to four highlights on its profile, such as the hardest climb, a lake on the way or the place where it gets dark. Swipe through them and the map moves along.
- **A flight over your route.** Fly takes you along the finished route in 3D in a minute and a half at most. The light is the light of your own trip, so you also see where the sun will be low.
- **Routes on your own device.** If you choose On this device in the settings, your routes on land are worked out on your own phone or computer, and their points aren’t sent to any routing server.

### Weather on the map

Is that rain coming this way? Move the timeline and you see the rain, wind, clouds, thunder, temperature and snow for the next 48 hours. When there’s a route on the map, your trip moves along on the same timeline.

- **Moving water.** The water moves on the map as well, with waves as the forecast has them and rivers and currents going their own way.
- **Wind on the route.** Along your route you see where the wind will be against you, from the side or behind you.
- **Rain and lightning now.** The radar shows where it’s raining right now, and in Finland you also see the lightning of the last hour.
- **Road weather cameras.** In Finland, the road weather cameras show what it looks like out there right now, and you can play back the last 24 hours.
- **Hour by hour.** The weather card goes through your trip hour by hour: how warm it feels, how hard the gusts are, when it rains and how high the waves may be where you’ll be then.
- **Best time to leave.** You see a day at a time how much of the trip would be in the rain, the heat, a headwind or the dark if you left at a certain hour, and up to three good times to go. Hours with thunder or a severe official warning are left out.
- **Weather at places.** Towns and villages on the map can show their sky and temperature, and a tap opens the place’s own forecast.
- **Daylight.** Sunrise, sunset and twilight are worked out for the place and the day, also in the polar night and under the midnight sun.

### Lakes, rivers and the sea

How deep is it there, and where do the boats go? Shades of blue show the depth of about 1,900 lakes in Finland. At sea you see the depths, the fairways and the sea marks, in Finland and far beyond.

- **Route styles on water.** You can ask for a route that keeps near the shore, stays sheltered from the wind or goes straight across open water.
- **Sea marks.** Fairways, buoys and lights are on the map, and in Finland a tap tells you more about each of them.
- **Ships nearby.** In the northern Baltic you see the ships where they are right now, and a tap tells you a ship’s name, speed and destination.
- **Portages and locks.** The route carries round dams and rapids, and goes through locks by water.
- **Waves on your route.** Polku estimates the waves from the wind and from how much open water it has blown over. Alerts tells you where they may be too rough for your kayak, canoe or SUP.
- **Shallow water.** On the lakes that have been surveyed, the route keeps off water less than half a metre deep when the way round is short. You can also have the shallows highlighted on the map.
- **River flow.** If there’s a measuring station on the river near your route, you see how much water is flowing. In Finland and Sweden Polku also tells you whether that’s high, normal or low for the date.
- **Swimming across a fairway.** If you’re swimming, Alerts tells you about every boat fairway you’d cross.

### Route suggestions

If you haven’t got a particular destination in mind, Polku can suggest something. Say how far or how long you want to go and which way, and you get three routes to compare. They can come back to where you started or end somewhere else.

- **Start into the wind.** On a bike ride you can start into the wind, so that it helps you on the way home.
- **By way of a café.** You can also have the route go through a place you pick on the map, such as a café or a lookout.
- **Trails that are new to you.** If you add your own activities to Polku, it can suggest trails and roads you haven’t been along yet.
- **Round trips on the water.** Round trips work on the water too, for example along the shore or round a lake.
- **Comparing the suggestions.** You can compare them by distance, time, climbing, how much of them is trail and how much you’d go along twice. If none of them feels right, ask for more.
- **Where you’ve been.** Add your activities as GPX, FIT or TCX files, or as the whole zip you get from Strava or Garmin, and the map shows where you’ve been and which trails you haven’t tried yet. They stay on your device.

### What Alerts checks

- **Weather warnings.** You see the official weather warnings on your way in Finland, Sweden, Norway, Germany, Austria, France, Ireland, Canada and the United States.
- **Roads and traffic.** Alerts warns you about busy roads, and in Finland also about road works, accidents and slippery surfaces.
- **Areas closed for wildlife.** In Switzerland, Norway and Sweden you see if an area is closed for nesting birds or other wildlife on the day you’re there.
- **Dark stretches.** If part of the trip is after dark, you see how much of it, and how much of that is lit.
- **What couldn’t be checked.** Alerts also tells you what it couldn’t check, and why.
- **Steep and technical parts.** You’ll know in advance about steep climbs and descents, steps, technical trails and paths where bikes aren’t allowed.
- **Known and estimated surfaces.** Nobody has mapped the surface of every path. You see how much of your route’s surface is on the map, how much Polku has estimated and how much nobody knows.
- **Legs without a route.** If Polku can’t find a way for some part of the route, it draws a dashed straight line there, and Alerts tells you why.

### Marked routes and places to stop

- **Marked routes near you.** You get the official routes near you on one list, in Finland 11 kinds from nature trails to ski tracks.
- **Follow a marked route.** You can follow an official route just as it is, or make it part of your own.
- **Lean-tos and huts.** The map also shows good places to stop, such as lean-tos, huts, campfire sites and landing places.
- **Other places on the map.** You can also find campsites, drinking water, swimming spots, toilets and bike parking. When you zoom in, shops, cafés, restaurants and pharmacies show up as well.

### Winter

- **Winter routes.** You see which paths are ploughed, and where the ski tracks, skating routes and snowmobile routes go.
- **Snow depth.** You can check how deep the snow is, from the forecast and from the Finnish Meteorological Institute’s measurements.
- **Ice.** You can look at the sea ice and the ice roads, and Alerts warns you about thin ice.
- **Snow on your way.** Snow slows you down, and Polku counts that in your travel time. New snow in the forecast turns the landscape white on the map too.
- **Avalanche danger.** In Europe’s forecast regions you see the day’s avalanche danger, and closer up the slopes the bulletin warns about. The bulletin is for a whole region, so judging a single slope is always up to you.
- **Pistes, lifts and mountain huts.** Pistes, lifts, ski touring routes and mountain huts are on the map all over the world.

### Without a connection

- **Along your route.** You can save the map, the terrain and the forecast along your route, and you see the size of the download first.
- **A whole region.** If you don’t know yet where you’ll go, you can save a whole region, or even all of Finland.
- **New routes too.** With the routing data saved you can plan new routes offline as well, and for all of Finland it’s 127 MB.
- **A test at home.** Before you leave, you can try at home what you’ll have when there’s no signal.
- **Official maps offline.** You can also keep the official maps of Norway, France, Austria, Germany, Spain, the United States, Queensland and Tasmania on your device.
- **Pausing a download.** You can pause a big download and go on with it later, even if you’ve reloaded the page in between.

### Saving, sharing and files

- **Your routes.** You see a picture of every route you’ve saved, and the last ten you drew but didn’t save are kept as well.
- **A link to share.** Send a friend a link, and they get your route with its departure time, or just a single spot, on their own map.
- **To your watch or bike computer.** Pick your watch or bike computer, and Polku makes a file that suits it, whether it’s a Garmin, Wahoo, Suunto, COROS, Polar or Karoo.
- **Files from other apps.** You can open GPX, KML, FIT and TCX files from other apps, and several GPX or KML files at once.
- **The turns, by name.** The file for a Garmin, Suunto or Wahoo also has the turns, with the names of the streets and trails.
- **A recording on the paths.** You can put a track you’ve recorded with a watch on the paths it goes along, and then you see its surface as well.
- **Earlier versions.** If you change your mind about a saved route, you can go back to the original or to one of up to five earlier versions.
- **The whole plan in a file.** A GPX file saved from Polku opens in Polku again just as you made it, with its stops, sports, areas to avoid and departure time. You can also move all your routes and settings to another device in one file.
- **Example routes.** If you’d like to see what a finished route looks like, open one of the four examples, such as the hike in Koli or the paddle in Helsinki.
- **Polku on your home screen.** Polku works in the browser, but you can also install it with an icon of its own. On Android you can then open a route in it straight from another app.

### In bright sun and in the dark

- **High contrast.** In bright sunlight you can have thicker trails, and buttons and texts that stand out more clearly.
- **Dark colours.** In the evening you can switch to dark panels and a night map.
- **Only the map.** One press hides all the menus, and the whole screen is map.
- **With the keyboard.** You can move the map and draw a route with the keyboard alone.
- **Less motion.** If you’ve asked for less motion in your device’s settings, the weather on the map stays still.

<!-- /features -->
