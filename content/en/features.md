---
title: "Polku features | Outdoor maps, route planning, weather and offline use"
description: "Explore all Polku features: terrain and nautical maps, multisport routing, round trips, Strava and Garmin activity history, route weather, offline routing and more."
translationKey: "features"
layout: "features"
kind: "Features"
h1: "What you can do with Polku"
lede: "What could you do if detailed map data, fast route planning, weather forecasts, waterways and your own activity history were all part of the same app? Polku is a free worldwide outdoor map and route planner built around those combinations."
hero:
  shot: "weather.webp"
  alt: "A gravel ride from Savonlinna to Punkaharju on Polku’s map. The weather card has the day as one picture over the route’s hills, with the clouds, the wind and a shower at the times you’d be there."
topicsLabel: "Topics"
topics: [weather, planning, following, maps, alerts, water, suggestions, transport, offline, places, winter, files, light]
end: "Plan your first route"
---

Some of the most interesting things you can do with Polku come from combining rather different kinds of data. Your activity history can help work out which trails to try next. A headwind changes your pace, which changes when you arrive and therefore which part of the forecast applies. An island changes the waves you'll encounter on a lake. These are the kinds of details that become particularly interesting once you can actually play with them on a map.

Here are some examples of how Polku's features work together, followed by [all features by topic](#all-features-by-topic) if you're looking for something specific. Polku is evolving quite quickly, so this page, updated on 2026-12-27, may not cover the very latest additions. You'll find those in [What's new](/en/changelog/). There's more about how Polku started and why it's free on [the About page](/en/about/).

## Three of the best routes, wherever you start {#three-good-loops-wherever-you-start}

There's quite a bit more to Polku's route generator than finding a way back to the starting point. On land, it examines hundreds or thousands of possible routes on your own device, ranks them by how well they meet your preferences, and chooses three that are genuinely different. The ranking considers the desired distance or duration, direction, repeated stretches, warnings and portages, as well as the different terrain preferences for each sport. For mountain biking and trail running, for example, it favours trails; for hiking, paths and tracks; for gravel, unpaved ways; and for road cycling, paved roads. You can also choose a route via a place on the map, and on a bike you can ask to start into the wind so you have it behind you on the way home. Where possible, routes avoid dead ends, stay near your requested distance and repeat no more than a quarter of the route. They are built on OpenStreetMap's road and trail network.

You can see which one has the most forest, which is the flattest and which spends the most time by the water. Press **Compare**, and you have their profiles side by side on the same scale. If one of them is almost right, take hold of its letter on the map and pull the route to where you'd rather go. The distance, time and climbing are worked out again straight away, and if the change wasn't such a good idea, you can undo it.

{{< shot src="roundtrip.webp" alt="Three suggested mountain bike routes on Polku's map. The list beside them has the length, time, climbing and a small profile of each." >}}

## What if I didn't leave until two? {#the-weather-where-youll-be-by-then}

It might be sunny when you set off on a ride, but a few hours later you could be heading straight into a rain shower somewhere completely different. That's where combining a weather forecast with your route plan gets interesting. So Polku first works out when you'll be at each part of the route, and then looks up the forecast for that place at that time. It also calculates how much the wind slows you down or helps you along. With a headwind you'll get there later, and by then the weather has moved on too, so Polku checks the forecast once more with the new times.

When you've finished a route, press **Leave now** on its card and the whole day's weather opens above the route's elevation profile. Drag the day sideways to change when you leave. The hills stay where they are while the rain, the clouds, the wind and the dark move across them, and your arrival time changes as they do. You can also turn the route round and see how many kilometres of headwind that would save you. The best time to leave is already marked, and Polku won't pick an hour when thunder is forecast or a severe weather warning has been issued along your way. The forecast reaches {forecast_days} days ahead, although after the first three it gets fairly uncertain.

{{< shot src="weather.webp" alt="A gravel ride from Savonlinna to Punkaharju on Polku's map. The weather card has the day as one picture over the route's hills, with the clouds, the wind and a shower at the times you'd be there." >}}

## The trails I haven't been on yet

What if all the rides you've recorded over the years in Strava or Garmin could help you plan your next one? It's easy to ride the same few routes close to home, even when there are plenty of trails you've never explored. You can add your whole activity history to Polku as a single zip file, which you can request from Strava or Garmin. After that, every road and trail you've been on glows on the map, and the more often you've been along it, the brighter it gets.

You can use the same history to plan something new. Choose **New to me** and ask for, say, a 30-kilometre ride from where you usually start. Polku then clearly prefers roads and trails that are new to you over ones you already know. You decide how far out of your way the route may go to find them, and for each suggestion you see how much of it is new to you.

Even on a route that's completely new to you, Polku spots the climbs you've done before. If you've been up the same hill six times in the same sport, the profile shows your best time and how long it usually takes you. When you open a route you've done before, you can switch to your own speeds, and from then on Polku times every route in that sport by them. Your history never leaves your device, and all the calculating happens there too. So far this has only been tested with test files made for the purpose, the largest with {history_test} activities, so a real Strava file may still turn up a surprise or two.

## What will the waves be like when I get there?

Polku has its own wave model for lakes and sheltered waters, where a conventional marine forecast doesn't necessarily tell you much. The same wind can produce very different conditions behind an island and out on the open water. Every hundred metres along a water route, Polku measures from the map how far the open water continues in different directions, up to {waves_open_water_km} kilometres. It also knows where the wind will be coming from by the time you get to each spot, and that's enough for an estimate of the waves there. On open water in the Baltic and most of Europe's other seas, the waves for about the next three days come from an actual sea forecast, swell included. On lakes and among islands they're Polku's own estimate. The same crossing can be perfectly pleasant in a sea kayak and too much on a SUP, so the point at which you get a warning depends on what you're paddling.

The route goes round mapped rocks and shoals, and in Finland, if the way round is short, it also avoids rocks lying just under the surface. At a dam it takes you ashore and looks for a sensible way to carry the kayak past, keeping clear of houses and following paths and small roads where there are any nearby. It doesn't take currents or tides into account. No map has every rock, so out on the water it's still best to trust the official chart and your own eyes.

{{< shot src="water.webp" alt="A paddling route on Polku's map from Kaivopuisto to Suomenlinna, straight across the fairway between the islands." >}}

## Two hours to spare and no plan

Sometimes you just feel like going out but don't have anywhere in particular in mind. **How far can I go?** lights up all the roads and trails you can get to and back from in the time you've got. Give yourself longer and the light spreads further along the trails. Polku takes every hill and surface into account, and your own speed, so a lean-to on the far side of a bog can stay dark even if it's very close as the crow flies. Tap a lit trail and Polku makes you a route there.

## Could I ride up that?

OpenStreetMap often tells you how hard a trail is to ride. It's much less likely to say how hard the trail is to pedal up, so Polku estimates that itself from the shape of the ground. It reads the elevation every few metres along the trail, estimates the gradient in stretches of about 25 metres, and takes loose surfaces and the trail's technical difficulty into account too. That way trails can be coloured by how hard they are to climb even where nobody has graded them. To see the colours, open Layers and choose **Uphill** under **Trail colours**. They're only an estimate, and Polku has no idea how slippery the roots are today.

In Finland the map also has trails that are in the National Land Survey's data but missing from OpenStreetMap. Your device compares the two maps and draws the missing ones as thin dashed lines when you look at the map up close. Routes don't follow them by themselves, but you can draw along them freehand. Some of these trails may have grown over by now, and some are just waiting for somebody to go and have a look and add them to OpenStreetMap.

{{< shot src="uphill.webp" alt="Trails on a forest hill in 3D on Polku's map, coloured by how hard they are to climb on a bike." >}}

## A map you can just look at

You could quite happily spend some time exploring Polku's map even if you aren't planning to go anywhere. Turn on the rain in **Weather**, drag the time forward and showers cross the map. Turn on the clouds instead and you can see roughly where the sun will be out, and when. You can look {timeline_h} hours ahead, and the forecast is at its most detailed in Finland, Scandinavia and the Baltic countries. The sea and the lakes have waves that follow the forecast, the water is calmer in the lee of the islands, and the rivers flow in the same direction as the real ones. The map can also show the shadows of hills, trees and buildings. They move as you drag the time too, so you'll know before you leave home whether the lean-to gets any sun tomorrow evening.

The same map can show you where to see stars at night when you turn on **Dark sky** in Layers. It's based on satellite images, where the lights of towns and cities stand out. Hold your finger on a spot for a moment and you get an estimate of how many stars you'd see there on a clear night with no moon. In the centre of Helsinki it's about {stars_helsinki}, and in the wilderness of eastern Lapland about {stars_lapland}. Turn on the clouds as well, and stars stay on the map only where the sky is clear at the time you've chosen. Polku can't forecast the northern lights, but at least you'll know where to wait for them.

## Fly your route before you go

An elevation profile will tell you a hill is steep, but it's not quite the same as having it there in front of you. When your route is finished, press **Fly**. The camera comes down to the start and follows the whole route over an aerial photo, with the hills rising around you. The route itself is a see-through wall rising from the ground, coloured by gradient or by how hard the trail is if you like, and the nearest peaks, villages and lakes are labelled. The flight slows down on the climbs. A 25-kilometre route takes about half a minute to fly, and you can drag the profile to any point to see what time you'd be there and whether it'd be sunny or raining. It's fun just to watch, but it also gives you a pretty good idea of the day ahead.

## By bike to the shore, by kayak to the island

On a summer's day you might well feel like cycling to the shore, paddling to an island and going for a run while you're there. In Polku you can plan the whole day as one route. Each leg goes at its own speed, and routes on the water are found in quite a different way from those on land. There's also time set aside for changing from one sport to the next. Polku remembers where you left the bike or the kayak too, and points it out if the route never comes back for it.

If a trip on land ends up with a day of more than twelve hours, Polku offers to add the nights. Say yes and the trip is split into days of up to about eight hours, with each night at a lean-to, a hut or a campsite along the way if there's one in the right sort of place. Of course, Polku can't know whether there'll be room for you. You then see the distance, the climbing and the weather for each day separately.

{{< shot src="multisport.webp" phone=true alt="A ride, a paddle and a run as one route on a phone, with the change from the bike to the kayak in the list." >}}

## How do I get back from there?

A hike is often nicer when it doesn't have to end where it began. If your route passes near a railway station in Finland or Norway, tap the station on the map. Polku tells you when you'll be there and which direct train takes you back to near where you started, if there is one. You'll also see the trains moving on the map. In Finland they're drawn {trains_delay_s} seconds behind, so the next measured position is usually known already and Polku doesn't have to guess where the train is.

In Finland you can tap a bus or tram stop as well and see the next departures. One particularly interesting detail is how small the timetables turn out to be in the end. If you count every stop made by every service on every day there's a timetable for, the data fetched on 2026-12-26 has {bus_departures_millions} million departures from about {bus_stops} stops. The bus and tram timetables for the whole country still take up only {bus_timetables_mb} megabytes, so they're included when you save an offline map of anywhere in Finland. Polku doesn't know when a bus is running late, and train times need a connection.

## What might I run into on the way?

Polku recognises more than {alert_kinds} types of route alerts that can affect your trip. When your route is finished, Polku looks along the way for the ones that matter for your sport, the place and the time you'll be there. Some of them you'd probably think of yourself, such as thunder, darkness or a steep hill. Others might not occur to you, like a shooting range beside the trail, a fallen tree that someone has marked on the map or a Swedish island that's closed just then for nesting birds. In winter Polku checks the avalanche bulletin to see whether your hike crosses or passes below the kind of slope it warns about. If a source doesn't answer, Polku tells you that too, so that an empty list doesn't make it look as if everything's fine when some of it was never checked.

When you set off, press **Go** on your phone. You'll see the next turn, and once you've been moving for a while, your arrival time is based on how fast you're actually going. Polku keeps the screen on if the browser allows it, because a browser can't get your location while the phone is locked, so it's worth packing a power bank for a longer trip. If something happens, **Where you are · 112** shows your coordinates in a form you can read out to the emergency services, and the nearest road a car can reach. You get the coordinates without a connection too. The road is then the nearest one Polku knows of, so it's a good idea to save the area on your phone beforehand.

{{< shot src="alerts.webp" alt="A mountain bike route on Polku's map with its alerts listed beside it, each of them marked on the route." >}}

## A route that keeps up with your finger

When you drag a route on the map, it's redrawn as your finger moves. This was measured in December on my own Samsung Galaxy S26 Ultra. Once the phone had got the area's roads and trails ready for routing, the new line on a mountain bike route typically appeared in {phone_drag_jkl_lo}–{phone_drag_jkl_hi} milliseconds in Jyväskylä and in {phone_drag_hki} milliseconds in Helsinki. Polku's routing on land is built on the open-source BRouter, and on the same phone BRouter took {phone_brouter_jkl_lo}–{phone_brouter_jkl_hi} milliseconds for the same thing in Jyväskylä and {phone_brouter_hki_lo}–{phone_brouter_hki_hi} in Helsinki.

The speed is useful for more than dragging. When one route takes only a moment, you can calculate hundreds or thousands of them, and that's what many of the things on this page rely on. And since the calculating can be done on your own device, you can get a new route even in a forest with no signal, as long as you've saved the area beforehand. On [the routing page](/en/routing/) you can watch a recorded measurement of how Polku's routing and BRouter keep up with the same drag, and then open that route in Polku and drag it yourself.

## All features by topic
