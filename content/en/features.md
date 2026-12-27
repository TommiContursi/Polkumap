---
title: "Polku features | Outdoor maps, route planning, weather and offline use"
description: "Everything Polku does: trail maps and official maps, routes on land and water, weather for your trip, alerts, offline maps, and GPX and FIT files."
translationKey: "features"
layout: "features"
kind: "Features"
h1: "What you can do with Polku"
lede: "Polku is a free outdoor map and route planner that tries to tell you before you leave what you'd otherwise only find out on the way, such as where you'll have a headwind, where it'll get dark and where you might have to push the bike. It runs in the browser on your phone and computer with no account, and you can save the maps for places with no signal."
hero:
  shot: "weather.webp"
  alt: "A gravel ride on Polku’s map. The weather card shows the rain, the wind and the temperature hour by hour for where you’ll be."
topicsLabel: "Topics"
topics: [weather, planning, following, maps, alerts, water, suggestions, transport, offline, places, winter, files, light]
end: "Plan your first route"
---

These days quite a few services let you draw a route on a map, and nearly all of them have OpenStreetMap's trails. What interests me more is how much you can find out about a route in advance when the same calculation also takes in the weather, the shape of the land, the water, the timetables and even the trails you've already been on. Most of what Polku does has come from combinations like that.

I'll start with the things that I think make Polku worth trying. After them you'll find [all the features by topic](#all-features-by-topic). [About Polku](/en/about/) tells you who makes it and why it's free. This page was updated on 2026-12-27, and anything newer is in [What's new](/en/changelog/).

## What if I didn't leave until two?

A weather forecast usually tells you about one place. That isn't quite enough on a bike, because in three hours I could be fifty kilometres away and heading in a completely different direction. So Polku first works out when you'll be at each part of the route, and then looks up the forecast for that place at that time. It also works out how much the wind slows you down or helps you along. With a headwind you'll get there later, and by then the weather has moved on too, so Polku checks the forecast once more with the new times.

When your route is finished, press **Leave now** on its card and the whole day opens above it. The ground stays where it is, and as you drag the day sideways, the rain, the clouds, the wind and the dark move across it and your arrival time changes with them. You can also turn the route round and see how many kilometres of headwind that would save you. The best time to leave is already marked, and it's never an hour when you'd run into thunder or a severe weather warning. The forecast reaches {forecast_days} days ahead, although after the first three it gets fairly uncertain.

{{< shot src="weather.webp" alt="A gravel ride on Polku's map. The weather card shows the rain, the wind and the temperature hour by hour for where you'll be." >}}

## The trails I haven't been on yet

It's easy to end up doing the same few loops close to home, even when there are plenty of trails nearby you've just never happened to turn onto. You can add your whole activity history to Polku as a single zip file, which you can request from Strava or Garmin. The roads and trails you've been on then glow on the map, and the more often you've been along one, the brighter it gets.

What I find even more interesting is that your history also affects the routing. You can choose **New to me** and ask for, say, a 30-kilometre loop from where you usually start. To the router, every metre you've already covered is then a slightly worse option than a new one, so it would rather look for a way through places you haven't been. For each suggestion you see how much of it is new to you.

Polku also recognises climbs you know on a route you've never done before. If you've been up the same hill six times in the same sport, the profile shows your best time and how long it usually takes you. You can have the whole route timed by the pace of your own trips as well. Your history stays on your device, and all of this is worked out there. So far it's been tested with made-up histories, the largest with {history_test} activities, so a real Strava file may still turn up a surprise or two.

## What will the waves be like when I get there?

For a paddler, a wind forecast on its own only tells part of the story. Eight metres per second behind an island is nothing like eight metres per second on open water that the wind has had ten kilometres to work on. Every hundred metres along a water route, Polku measures from the map how far the open water continues in different directions, up to {waves_open_water_km} kilometres. As it also knows when you'll be at each spot and where the wind will be coming from, it can estimate the waves waiting for you there. In the Baltic and on Europe's other open seas it uses an actual sea forecast, swell included. The same crossing can be perfectly pleasant in a sea kayak and too much on a SUP, so the point at which you get a warning depends on what you're paddling.

The route goes round mapped rocks and shoals, and in Finland it also keeps off rocks lying just under the surface when the way round is short. At a dam it goes ashore and looks for a carry much like the one you'd choose yourself, along paths and small roads and round the houses. On lakes the waves are Polku's own estimate, and the route doesn't take currents or tides into account. No map has every rock, so out on the water it's still best to trust the official chart and your own eyes.

{{< shot src="water.webp" alt="A paddling route on Polku's map from Kaivopuisto to Suomenlinna, straight across the fairway between the islands." >}}

## Two hours to spare and no plan

Sometimes you don't have anywhere in particular in mind, but you do have a couple of hours. **How far can I go?** lights up all the roads and trails you can reach in that time and still get back from. Give yourself longer and the light spreads further along the trails. Polku counts every hill and surface, and your own speed, so a shelter on the far side of a bog can stay dark even if it's very close as the crow flies. Tap a lit trail and you have a route there.

You can also ask Polku for ready-made suggestions. It tries thousands of loops on your device and shows you the best three that differ from each other. You can see which one has the most forest, which is the flattest and which spends the most time by the water, and compare their profiles on the same scale. If one of them is almost right, grab its letter on the map and pull the route to where you'd like it to go. Polku can't suggest a trail that nobody has added to OpenStreetMap yet.

{{< shot src="roundtrip.webp" alt="Three mountain bike loops to compare on Polku's map." >}}

## Could I ride up that?

OpenStreetMap often tells you how hard a trail is to ride. It's much rarer for anyone to have noted how hard it is to climb. Polku works that out itself from the terrain. It reads the elevation every few metres along the trail, estimates the gradient in stretches of about 25 metres, and takes loose surfaces and the trail's technical difficulty into account too. That way trails can be coloured by how hard they are to climb even where nobody has graded them. It's still an estimate, and it has no idea how slippery the roots happen to be today.

In Finland the map also has trails that are in the National Land Survey's data but missing from OpenStreetMap. Your device compares the two maps and draws the missing ones as thin dashed lines. Some of them may have grown over by now, and some are just waiting for somebody to go and have a look and add them to the map.

{{< shot src="uphill.webp" alt="Trails on a forest hill in 3D on Polku's map, coloured by how hard they are to climb on a bike." >}}

## A map you can just look at

I want the map to be interesting to explore even when you're not about to go anywhere. As you pull the weather forward in time, showers cross the map and you can see through the gaps in the clouds where the sun is shining. The sea and the lakes have waves that follow the forecast, the water is calmer in the lee of the islands, and the rivers flow the way they really do. You can also have the shadows of hills, trees and buildings for the hour you choose, so you'll know before you leave home whether the shelter gets any evening sun. Rain and clouds move most accurately in the Nordic and Baltic countries, and you can look {timeline_h} hours ahead.

At night the same map can show you where to see stars. How dark the sky is has been worked out from satellite images that show the lights of towns and cities. Tap a place and you get an estimate of how many stars you'd see there on a clear night with no moon. In the centre of Helsinki it's about {stars_helsinki}, and in the wilderness of eastern Lapland about {stars_lapland}. Turn on the clouds as well, and stars stay on the map only where the sky is both dark and clear at the time you've chosen. Polku can't forecast the northern lights, but at least you'll know where to wait for them.

## Fly your route before you go

An elevation profile tells you a hill is steep, but it's a bit different to see it in front of you. When your route is finished, press **Fly**. The camera comes down to the start and follows the whole route over an aerial photo, with the hills rising around you. The route stands up from the ground as a see-through wall, which can be coloured by gradient or by how hard the trail is, and the nearest peaks, villages and lakes have their names. The flight slows down on the climbs. It covers 25 kilometres in about half a minute, and you can drag the profile to any point to see what time you'd be there and what the weather would be like.

It's partly just fun to watch, but it also gives you a pretty good idea of the day ahead.

## By bike to the shore, by kayak to the island

A trip doesn't always stick to one sport. In Polku you can cycle to the shore, paddle to an island and carry on running from there, all as one route. Land and water have separate routers, each leg has its own speed, and there's time set aside for changing from one sport to the next. Polku also remembers where you left the bike or the kayak, and points it out if the route never comes back for it.

If a hike turns out too long for one day, Polku offers to add the nights. One press divides the trip into days of about eight hours, with each night at a lean-to, a hut or a campsite on the way if there's one in a suitable spot. Nobody can promise there'll be room, of course. After that each day has its own distance, climbing and weather.

{{< shot src="multisport.webp" phone=true alt="A ride, a paddle and a run as one route on a phone, with the change from the bike to the kayak in the list." >}}

## How do I get back from there?

A hike is often nicer when it doesn't have to end where it began. If your route passes near a railway station in Finland or Norway, Polku looks up when you'll be there and which direct train takes you back to where you started. The trains move on the map too. In Finland they're drawn {trains_delay_s} seconds behind, so the next measured position is usually known already and Polku doesn't have to guess where the train is.

Tap a bus or tram stop anywhere in Finland and you'll see the next departures. What I find most interesting here is how little space the timetables take up in the end. If you count every stop of every service on every day the timetables cover, the data of 2026-12-26 had {bus_departures_millions} million departures from about {bus_stops} stops. The timetables for the whole country still take up only {bus_timetables_mb} megabytes, so they come along when you save an offline map in Finland. Polku doesn't know when a bus is running late.

## What might be in the way?

Polku goes through your finished route and looks for more than {alert_kinds} kinds of things, going by when you'll be at each part of it. Some of them you'd probably think of yourself, such as thunder, darkness or a steep hill. Others might not occur to you, like a shooting range beside the trail, a tree that's fallen across it or a Swedish island that's closed just then for nesting birds. In winter Polku checks the avalanche bulletin to see whether your hike goes on or below the kind of slope it warns about. If a source doesn't answer, Polku tells you that too. An empty list shouldn't make it look as if everything's fine when nobody was able to check.

When you set off, press **Go** on your phone. You see the next turn, and after a while your arrival time is worked out from the pace you're actually going at. If something happens, **Where you are · 112** shows your coordinates in a form you can read out to the emergency services, and the nearest road a car can reach. That works without a connection too, as long as you've had your location on along the way. The screen has to stay on the whole time, because a browser isn't told where you are while the phone is locked. It's worth taking a power bank on a longer trip.

{{< shot src="alerts.webp" alt="A mountain bike route on Polku's map with its alerts listed beside it, each of them marked on the route." >}}

## A route that keeps up with your finger

When you drag a route on the map, it's redrawn as your finger moves. On my own Samsung Galaxy S26 Ultra, in a test in December, the new line was on the map {phone_drag_jkl_lo}–{phone_drag_jkl_hi} milliseconds after the finger moved in Jyväskylä and {phone_drag_hki} in Helsinki, once the area's routing network had been prepared. The open-source BRouter, which Polku's routing on land is built on, took {phone_brouter_jkl_lo}–{phone_brouter_jkl_hi} and {phone_brouter_hki_lo}–{phone_brouter_hki_hi} milliseconds for the same thing on the same phone.

The speed is useful for more than dragging. When one route takes only a moment to work out, you can work out thousands of them, and that's what many of the things on this page rely on. And since it all happens on your own device, you can also get a new route in a forest with no signal, as long as you've saved the area beforehand. You can compare the old and the new for yourself on [the routing page](/en/routing/).

## All features by topic
