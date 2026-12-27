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

Your settings, your saved routes, the route on the planner, cached data and offline areas stay in your browser’s storage.

When you follow a route with **Go**, your trip is kept on your device in **Where you’ve been**: where you went and when, from when you come to the route until you’re at its end. It stays there until you delete it, and Polku sends it nowhere.

## Counting page loads

On polkumap.com, Cloudflare Web Analytics counts page loads and how fast they are. It receives the page’s address without the route or the map’s position, the load timings and the browser’s version, and keeps nothing on your device.

## Counting what doesn’t work

On polkumap.com, Polku counts how often each data service answered or failed, so that its maker sees what doesn’t work. When you leave the page, at most every ten minutes while it stays open, one small request takes the counts and the app’s version to Polku’s own source watch (status.polkumap.com, on Cloudflare), which adds the country the request came from. It carries no position and no route. Your IP address is used only to limit how many of these one address can send a minute, and isn’t kept. What is kept, for {source_watch_days} days, is each day’s sums by service, country and version.

## The data services

Polku asks the data services on [About Polku]({{< relref "credits" >}}) directly. They receive your IP address, and the map area or the route’s coordinates they need to answer.

- **Routing data** is fetched by area, {routing_area_deg}° of latitude and longitude at a time (about {routing_area_w_km} × {routing_area_h_km} km), never with a position. A route worked out on your device sends nothing at all.
- **Polku’s own routing server** (route.polkumap.com, through Cloudflare) receives a route’s points when it works the route out, as the public BRouter would. The server keeps no log of routes or addresses, and nothing is cached on the way. To make Polku better where and how people plan, never for marketing or to tell people apart, Cloudflare counts each request to the server as it passes and keeps the counts for {route_count_months} months: the {routing_area_deg}° area the route starts in (about {routing_area_w_km} × {routing_area_h_km} km), its profile and route style, what kind of request it is (a route, its exact check, another way, or a drag’s or round trip’s line), its length in a straight line, how many points and places to avoid it has, how long the server took and which of its routers answered, the answer’s status, and whether the request came from polkumap.com, a copy being worked on, a script or another site. No point finer than that area, no address and nothing else from your browser is counted, and nothing is read from your device for it. Opening the planner, or the first route that needs the server, makes one call there with no position: it asks where the server routes, so the first route needn’t wait for the connection.
- **data.polkumap.com**, on Cloudflare R2, serves Polku’s routing data, its OpenStreetMap data, its search index and its copies of the National Land Survey’s map, the terrain, LIPAS, Digiroad and the forest types. Cloudflare sees which of these files a browser reads, never a position, and keeps a sample of those requests in the site’s analytics for about a month, with no full log. For the routing data, the OpenStreetMap data and the copies, that tells roughly which area is on the map or being planned.
- **Search** reads the index on your device, so for search, the files Cloudflare sees read tell the first letters of a word typed (and, for a very common word, the map’s area to about {search_area_km} km), never the words. Photon, asked when the index’s answer isn’t complete, receives the words and the map’s centre rounded to about a kilometre.
- **QLever and Overpass**, beyond Polku’s own OpenStreetMap data (and for dams, weirs, locks, pistes, lifts and mountain huts everywhere), receive the area of each map tile asked for, about {osm_tile_min_km} to {osm_tile_max_km} km across, as the hosts of the map’s tiles do. For trail details, water hazards, winter ways, reedbeds, springs, fire places and similar places, pistes, lifts and mountain huts, QLever receives up to {qlever_tiles_w} × {qlever_tiles_h} such tiles together. For **Places to sleep nearby** they receive the area within {sleep_radius_km} km of the night’s stop, and for **All OpenStreetMap details** the OpenStreetMap number of the way or place on the card, or the spot tapped.
- **Overture Maps**, beyond Polku’s own OpenStreetMap data, gives fences, gates and a tapped path’s name and width early. Its hosts, Amazon and Cloudflare, see which parts of its files a browser reads. That tells the area of each map tile with trail details, or of the one around a path you tap, a few kilometres across, never your position.
- **The moving water** asks for the waves, currents and rivers of the area on the map once the map has rested. The Finnish Meteorological Institute gets points spread over the view, Open-Meteo gets forecast areas and a few places in it, and USGS Water Data, in the United States, gets the view’s area rounded out to half a degree. The hosts of Open-Meteo’s wave forecasts and of Copernicus Marine see which parts of their files a browser reads, which tells roughly where the map is, never your position. You can turn **Moving water** off in **Layers**.

## Your position

Your exact position is used on your device and sent only when you ask for something from where you are. A round trip from **Where I am** starts there, rounded to about a metre, so that start is routed like any other waypoint, and it stays with the route if you take one of the loops. The top bar shows the weather in the area on the map. The weather service gets the middle of the map rounded to about {weather_area_km} km, which is the area you’re in while the map follows you. You can turn it off in Settings. Nearby search and ship information use an approximate map centre instead.
