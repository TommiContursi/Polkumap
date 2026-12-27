---
title: "Privacy: what Polku keeps and what it sends | Polku"
description: "Polku has no account and no cookies. What stays on your device, and what Polku sends, to whom and why."
translationKey: "privacy"
layout: "plain"
kind: "Polku"
h1: "Privacy"
lede: "Polku runs in your browser, with no account or cookies. Here is what stays on your device, and what is sent, to whom and why."
---

## What stays on your device

Your settings, your saved routes, the route on the map, the last ten routes you drew and didn’t save, cached data and offline areas stay in your browser’s storage.

So do the activities you add to **Where you’ve been**. Polku reads them on your device and sends them nowhere. When you first add them, the map goes to where you’ve been the most, so the services behind the map and the weather see that area as they see any other you look at. Suggestions based on your activities are worked out on your device too. Open-Meteo gets the start, so that Polku knows whether it has rained there. The start is rounded to about {weather_area_km} km if Polku takes it from your activities, and to about a kilometre if you choose it yourself or it’s where your route starts. On the water, the weather services get the area of the route to about {weather_cell_km} km, and the map’s water services are asked for the map squares the suggestions go through. The weather services never get your activities. A suggestion you use is a route like any other, so its points can go to a routing server.

If you share a route as a link, the whole route is in it: its points and lines, your breaks and nights, the places it avoids, your times and the route’s name if you typed it yourself. Your own notes are never in it. A link to a spot has the spot’s coordinates and name. Anyone with the link can see them. When somebody opens the link, its address also goes to Cloudflare, which serves polkumap.com.

When you follow a route with **Go**, your trip is kept on your device in **Where you’ve been**: where you went and when, from when you come to the route until you’re at its end. It stays there until you delete it, and Polku sends it nowhere.

## Counting page loads

On polkumap.com, Cloudflare Web Analytics counts page loads and how fast they are. It receives the page’s address without the route or the map’s position, the load timings and the browser’s version, and keeps nothing on your device.

## Counting what doesn’t work

On polkumap.com, Polku counts how often each data service answered or failed, so that its maker sees what doesn’t work. One small request takes the counts and the app’s version to Polku’s own source watch (status.polkumap.com, on Cloudflare) when you leave the page or switch to another tab, at most every ten minutes. The source watch adds the country the request came from. The request carries no position and no route. Your IP address is used only to limit how many of these one address can send a minute, and isn’t kept. Only each day’s totals by service, country and version are kept, for {source_watch_days} days.

## The data services

Polku asks the services listed on [Data, credits and licences]({{< relref "credits" >}}) directly. They see your IP address, and the area of the map or the route’s coordinates they need to answer.

### Routes

When a route is worked out on your device, nothing is sent to work it out. Your browser only fetches the routing data by area, {routing_area_deg}° of latitude and longitude at a time (about {routing_area_w_km} × {routing_area_h_km} km), never with a position.

Other routes are worked out on Polku’s own routing server (route.polkumap.com, through Cloudflare). It receives the route’s points and the places it avoids, as the public BRouter would. The server keeps no log of routes or addresses, and nothing is cached on the way. If it’s slow, full or can’t take the route, Polku asks brouter.de for the same route, and Valhalla when BRouter doesn’t answer or can’t find a route. If you choose **Settings → Data sources → Where routes are worked out → On this device**, no route on land is sent to a routing server.

So that Polku’s maker can see where and how people plan, and improve Polku to suit, Cloudflare counts each request to the routing server as it passes and keeps the counts for {route_count_months} months. This is what it counts:

- the {routing_area_deg}° area the route starts in
- the route’s profile and route style
- what kind of request it is: a route, a closer check of that route, an alternative route, or a line worked out while you drag a route or plan a round trip
- the route’s length in a straight line, and how many points and places to avoid it has
- how long the server took, which of its routers answered and the answer’s status
- whether the request came from polkumap.com, a copy being worked on, a script or another site

The counts don’t show any point of the route more exactly than that area, and they don’t include your address or anything else from your browser. Nothing is read from your device for them either. The counts are never used for marketing or to tell people apart.

When you open the planner, or make the first route that needs the server, Polku asks it which areas it routes in, and asks again now and then, so that your first route needn’t wait for the connection. That question carries no position.

When you put a track you’ve recorded on the paths, Polku fetches the routing data along it in squares of about {track_square_w_km} × {track_square_h_km} km. The track itself isn’t sent. When you open **Suggest routes**, Polku fetches squares like these round the start right away. They tell roughly which area you’re starting in, but not the exact start.

### The map

The services that the map’s tiles come from see which tiles your browser asks for, and that tells them roughly which area you’re looking at. When the map draws the shadows of trees, Source Cooperative’s server sees in the same way which parts of the tree-height files your browser reads.

Polku’s own data comes from data.polkumap.com, on Cloudflare R2, and so do its copies of others’ data, such as the National Land Survey’s map and the terrain. Cloudflare sees which of these files your browser reads, never your position. It keeps a sample of those requests in the site’s analytics for about a month, with no full log. The sample tells roughly which area was on the map or being planned.

### Search

Search reads its index on your device. From the files your browser fetches for it, Cloudflare can tell the first letters of a word you typed and, for a very common word, the map’s area to about {search_area_km} km, but never the words. When the index isn’t enough, Polku asks Photon, which gets the words and the middle of the map rounded to about a kilometre. LIPAS, Finland’s database of sports facilities, gets the words of every search of three letters or more, and a wide area around the middle of the map.

### Trails and places from OpenStreetMap

In Finland, Sweden, Norway and Estonia, the details of trails and places come from Polku’s own copy. Elsewhere Polku asks QLever and Overpass, which get the area of each map tile asked for, about {osm_tile_min_km} to {osm_tile_max_km} km across. QLever can get up to {qlever_tiles_w} × {qlever_tiles_h} of them at a time. Polku asks QLever and Overpass for pistes, ski lifts and mountain huts everywhere, in those four countries too. Overpass has several servers. Polku asks the ones run by FOSSGIS in Germany and Private.coffee in Austria, often both at once.

When you tap the map and the spot’s card opens, LIPAS gets a small area around the spot, and on the water Traficom gets the spot, for its depth. Outside those four countries, a tap on a lake, a park or a nature area sends the spot to Overpass. A tap on a wetland can send it in those four countries too, for the wetland’s name and kind.

**Places to sleep nearby** sends LIPAS the area within {sleep_radius_km} km of the night’s stop, and outside those four countries QLever or Overpass gets it too. **All OpenStreetMap details** sends the OpenStreetMap number of the way or place on the card, or the spot you tapped.

Outside those four countries, both **Along the way** and following your route with **Go** send QLever or Overpass the map squares your route goes through, each about {along_square_km} kilometres wide. In Finland, LIPAS gets an area around the route when you’re on the water, or when Polku’s own copy of the shelters doesn’t open. Neither gets the route itself.

Outside those four countries, Overture Maps gives fences, gates and the names of trails before the rest is there. Its hosts, Amazon and Cloudflare, see which parts of its files your browser reads. That tells them an area a few kilometres across, never your position.

### Trains, buses and Street View

When **Trains** is on, or a station’s card is open, Fintraffic is asked for every passenger train in Finland at once if the map shows a part of Finland, and Entur for every one in Norway if it shows a part of Norway. A station or a train is asked for when you open its card. If the station is by your route, Polku also asks for the trains to a station near where the route starts. When a finished route ends near a station and **Trains** is on, Polku asks for the trains from there, from the time you’re planned to be there. The services see which stations and trains are asked for and for what time, but never your position or your route.

The timetable of a bus or tram stop comes from Polku’s own copy when you open the stop’s card. Cloudflare sees which area’s timetables are read, but not which stop you’re looking at.

**Look around here** on a road’s card opens Google Street View in a new tab. Google gets the spot’s coordinates only when you press it.

### Weather and moving water

For the weather on your route, and on the routes Polku suggests to you, the weather services get points along them.

The top bar shows the weather in the area on the map, and for that the weather service gets the middle of the map rounded to about {weather_area_km} km. While the map follows you, that’s the area you’re in. Once a day Open-Meteo also gets that point for the time zone there, except in Finland and some other countries in Europe. You can turn the weather off in **Settings → Map and planner → Weather in the top bar**.

When **Weather** is open and you point at a place or stop the map over it, the weather service gets the forecast cell the place is in, not the exact spot. A cell is about {weather_cell_km} km across. Polku asks in the same way whether there’s snow where you’re looking, if there’s no snow station nearby. Lightning is fetched for the area on the screen, rounded to a tenth of a degree. When **Rain** or **Clouds** is on, the Finnish Meteorological Institute also gets evenly spaced points over the map’s area, for its finer forecast.

If your route goes over open sea, the Finnish Meteorological Institute is asked for the waves there in squares about {sea_square_km} km across, and Amazon’s server sees which parts of the German weather service’s wave forecast your browser reads. When you tap a lake or a river, Open-Meteo gets the spot to about {weather_area_km} km and its height, so that Polku can estimate whether the water is frozen. In late summer it usually isn’t asked.

**Moving water** asks for the waves, currents and rivers of the area on the map once the map has rested. The Finnish Meteorological Institute gets points spread over the view, Open-Meteo gets forecast cells and a few places in it, and in the United States USGS Water Data gets the view’s area rounded out to half a degree. The hosts of Open-Meteo’s wave forecasts and of Copernicus Marine see which parts of their files your browser reads, and that tells them roughly where the map is. The Finnish Environment Institute and SMHI each send all of their country’s river stations at once, and then get the numbers of the stations in view, as USGS Water Data does. When you finish a route on the water, the Finnish Environment Institute gets the area of that water, rounded out to about {paddle_area_km} km, and the institute and SMHI both get the numbers of the stations along the route. You can turn **Moving water** off in **Layers**.

### Warnings and closed areas

The weather warnings of Finland, Sweden, Norway, Germany, Austria, France and Ireland come for the whole country at once, so those services don’t learn where you’re going. In Canada, the service gets an area around the route, rounded out to whole degrees. In the United States, NOAA gets the area of the route or the map, rounded out to quarter degrees, and the codes of its forecast zones there.

For military areas and shooting ranges, **Alerts** asks QLever or Overpass for the squares your route goes through. In Finland they’re about {military_square_km} km across. For areas closed for wildlife, the service in Switzerland gets squares of about {closed_square_w_km} × {closed_square_h_km} km and the one in Norway squares of one degree. None of them gets the route itself. The squares of the area on the map are asked for in the same way until you turn **Areas closed for wildlife** off in **Layers**.

### In the United States

When **Public lands (US)** is on, ArcGIS gets the area on the map and a spot you tap. For bike routes, **Alerts** sends ArcGIS an area around your route, rounded out to a tenth of a degree, and the Forest Service gets the map squares the route goes through. When **River gauges (US)** is on, USGS Water Data gets the area on the map with the same precision, and if you ask for the gauges along your route, the area you paddle through.

## Your position

Your exact position is used on your device and sent only when you ask for something from where you are. A round trip from **Where I am** starts from your position to about a metre, so that the start can be routed like any other waypoint. **Suggest routes** starts from your position too if no route is open, your location is on and you’re in the area on the map. On a first visit it also does so wherever you are, if you haven’t moved the map and your browser already lets Polku see your location. The same happens if you press **Show my location** before any suggestions have been made and you haven’t chosen a start yourself.

Opening **Suggest routes** doesn’t send the start anywhere yet. When you press **Suggest 3 routes**, a routing server gets it only if your device can’t work out the suggestions itself, if the area’s routing data doesn’t reach your device in time, or if you’ve chosen in Settings to have your routes worked out on the server. If you choose a direction by the wind, the weather service gets the forecast cell the start is in. If you use a suggestion, the start stays with the route. The points of a suggestion you use or pull on the map can go to a routing server like those of any other route. Polku also keeps the last start on your device, so that it can start there again next time.

Your position is used in a route in the same way when you press **Route here** on a place’s card, or add **Where I am** to your route from the search. Open-Meteo gets the start of a route and of the suggestions to about a kilometre, to tell whether it has rained there. **How far can I go?** also starts from your position if no route is open and your browser already lets Polku see where you are. It’s worked out on your device, but Open-Meteo gets the start to about a kilometre for the rain and, in winter, the weather service gets its forecast cell for the snow.

When you follow a route with **Go**, your position is compared with the route on your device. Your browser keeps where you’ve been and when, so that Polku can carry on if you reload the page. All of that stays on your device. If you leave the route and press **Route from here**, a routing server gets your exact position and the spot where you come back to the route. Neither is sent if you’ve chosen in Settings to have your routes worked out **On this device**.

**Where you are · 112** keeps your last position on your device and shows it for up to an hour. It also remembers the last road and place name it read. **Share my place** puts your coordinates in a message, and you choose who gets it. If you press the nearest road and the area’s routing data isn’t on your device, a routing server gets your exact position, for the way there on foot.

While the map follows you, the services behind the map and the weather see the area you’re in, never the exact spot. As long as your location is on, Polku fetches the map and the routing data around you again after each kilometre. A nearby search looks around your position if it’s on and in view, and otherwise around the middle of the map, or around the end of the route while you’re adding the next place to it. When you search for a café, for example, Photon gets that point to about a kilometre and LIPAS a wide area around it. For the nearest water, shelter or toilet, Photon isn’t asked. In Finland, LIPAS then gets an area around the point, but only if Polku’s own copy doesn’t open. Outside Finland, Sweden, Norway and Estonia, QLever or Overpass gets the map squares around it, each about {along_square_km} kilometres wide. Ship information always uses an approximate map centre.

When you open Polku for the first time, it guesses where to open the map from your device’s time zone or language. Nothing is sent for that.
