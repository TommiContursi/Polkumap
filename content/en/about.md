---
title: "About Polku | Free Outdoor Map and Route Planner"
description: "Explore the features of Polku, a free worldwide outdoor map and route planner, and learn why Tommi Contursi is building it."
translationKey: "about"
layout: "plain"
kind: "Polku"
h1: "About Polku"
lede: "Polku is a free outdoor map and multi-sport route planner that brings detailed maps, weather forecasts and trip planning together. It works worldwide in your browser, with nothing to install and no account."
---

I'm [Tommi Contursi](https://github.com/TommiContursi) and I develop [Polku](https://polkumap.com/) in my spare time in Jyväskylä, Finland. Had you asked me a few years ago what I'd want in a map of my own, I could probably have given you a long list. I doubt it would have included following a train across Norway, looking up the depth of a lake in Canada or working out how far I'd be willing to cycle out of my way to ride a trail near home that I'd never been on. I've since spent time on all three.

Originally I wanted to plan my mountain bike rides, road rides, paddling trips and trail runs on the same map. I also wanted to take it with me wherever I went. I can now plan a hike across the border between France and Switzerland with both countries' official topographic maps side by side and a weather forecast for the entire route. If you're here to see what else Polku can do, I've put together a [list of features](/en/features/).

## How it all started

I've always been fascinated by maps. As a kid I could spend hours studying them. I also used to draw maps of imaginary places in a squared notebook, very much in the style of the maps in *The Lord of the Rings*. I can still spend an entire evening exploring the trails, rivers and lakes of an area I have no particular plans to visit. I remember how incredible it was to open Google Earth for the first time and explore almost anywhere on the planet. What I particularly liked about OpenStreetMap was that if something was missing, I could put it on the map myself.

I started contributing to [OpenStreetMap](https://www.openstreetmap.org/) in 2010, when even Espoo was still largely a blank space on the map. I recorded my own routes with GPS devices and used the GPX tracks to fill in the map. Mountain biking in particular led me to map a lot of trails and their characteristics. A couple of years ago I also made [a mountain biking map style for the JOSM editor](https://github.com/TommiContursi/MTB-TrailMap-JOSM-Style), which makes it easier to see technical difficulty, uphill grades, width, visibility and surface when editing the map, as well as which trails are still missing that information.

I'm into mountain biking, gravel and road cycling, and climbing. Over the years I've used a number of excellent mapping, routing and weather services, including [Trailmap](https://trailmap.fi/), [Strava](https://www.strava.com/), [Komoot](https://www.komoot.com/), [Windy.app](https://windy.app/), [Orca](https://getorca.com/) and the [maps of the National Land Survey of Finland](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data). Each has its strengths, but I often ended up using several of them to plan a single trip. Quite often one service had a great feature that I wished I could combine with another service's map or route planner. Sometimes I also wondered why a feature that seemed particularly useful to me didn't really exist anywhere.

If I'm going kayaking, I'd like to know which way the wind will be blowing when I get out on open water. I could look up my route, the depths and the fairways on one map and the wind forecast on another. I was still left trying to work out where I'd be at what time and what the forecast would mean for my trip. If I can tell the app where I'm going, when I'm leaving and how fast I usually paddle, why am I the one doing the maths?

Of course, once I had the answer, I wanted to know what would happen if I went round the other side of the island or left a couple of hours later. What if I continued by bike the following morning? A lot of Polku's features have come about while I was trying to plan a trip and got sidetracked wondering why I couldn't work something out directly on the map.

## How I ended up building my own map

I made my first computer games in 1999 when I was twelve and started my first job in graphic design at fifteen. Since then I've worked in media, graphic design, web services and digital products. I have a master's degree in economics and business administration, specialising in information systems science, and I've worked at [Nordic Business Forum](https://www.nbforum.com/) since 2017, where I now head digital development and IT.

I've always enjoyed building things of my own and working with AI coding agents has got me back into it in a big way. I mainly use [OpenAI Codex](https://developers.openai.com/codex/), [Claude Code](https://code.claude.com/) and [Google Antigravity](https://antigravity.google/). Until recently it wouldn't have occurred to me to spend my evenings developing a routing engine for paddling. Now I can try several ways of solving the same problem, measure the difference and start over if I come up with a better idea.

The first version of Polku was released on 2026-10-12. By 2026-10-14 it could already plan trips combining different sports, with stops and overnight stays across several days. During the first two months I also built geospatial data infrastructure, developed water routing, incorporated national map datasets and spent a great deal of time making existing features faster and testing them. You can follow the development in [Polku's changelog](/en/changelog/).

## What can you do with one map?

If I cycle to a lake, paddle out to an island, spend the night there and go for a run in the morning, as far as I'm concerned I've been on one trip. I've never understood why I'd have to plan it as several separate routes. [Here's what that trip looks like in Polku](https://polkumap.com/?v=1&r=wxdnJwdzvCvhAf%40~f%40onE~H%7BfA&m=awa&s=mpu&a=mtb). I can choose a sport, route style and pace for each leg, allow time to change sports and add stops and overnight stays. Polku can also suggest places to spend the night.

What I originally wanted from the [route forecast](https://polkumap.com/?v=1&r=kfjvJkgbpCb%60%40juEfaAfcEzJfh%40&m=awa&a=gravel&s=gpu) was the weather at each point along the way at the time I expected to get there. Then it occurred to me that it works both ways. Paddling into a headwind slows me down, so I need a later forecast for the next crossing. I can now change the departure time and see what that does to the duration of the trip and how much of it I'd spend in the rain, in a headwind, in rough water or in the dark. I can also work backwards from the time I want to arrive.

I built a separate routing engine for paddling. Given a choice of going either way around an island, I'd happily paddle further to stay on the sheltered side. Polku takes [my choice of boat and routing preferences](/en/guides/paddling-route/) into account, along with the available information on wind exposure, estimated waves, water depth, rocks, fairways, reeds and rapids. It can even include a stretch where I need to carry my kayak from one lake to the next. Always check official nautical charts and assess the actual conditions on the water.

[When I plan a mountain bike ride](/en/mtb-map/), two routes can have exactly the same amount of climbing. I'd still like to know whether I'll be riding up a forest road with a gentle gradient or a steep, technical trail. That's why I wanted to be able to colour the elevation profile by surface and trail difficulty and use that information when calculating the route in the first place.

Sometimes I know exactly which trails I want to ride. I can trace them with my finger, drag the route, change the route style for part of the ride or draw a missing stretch freehand. More often I know how much time I have and what sort of terrain I feel like riding. That's when I ask [Polku to suggest a few rides](/en/routing/#routing-results).

You can save planned routes on your device or share them with a link. For a watch or a bike computer, Polku makes a file that suits it, and the file for a Garmin, a Suunto or a Wahoo has the turns in it too. You can bring in GPX, KML, FIT and TCX files from other apps. Maps, routes and routing data can be downloaded to your device for use in areas without a connection.

## Sometimes I just want to look at the map

I can easily spend an evening looking at a map of a place I have no plans to visit. I'll start somewhere in the mountains of Norway, up in Kilpisjärvi or on [the hills above Lake Pielinen in Koli](https://polkumap.com/?sport=mtb#12.3/63.08/29.80/0/45), switch between the topographic map and aerial imagery, turn the terrain around in 3D and follow a trail to see where it goes. I can check the type of forest, see how steeply the hillside drops towards the lake and, in places, see contours at one-metre intervals.

I can look up the time of sunset almost anywhere. What I want to know is when the sun will disappear behind that particular hill and whether the spot where I'm thinking of pitching my tent will still get the evening sun. In Polku I can change the time and watch the shadows of hills, trees and buildings move across the map. After dark I can see which streets and trails have lights.

In summer I might use the rain radar and lightning observations to see which way a thunderstorm is moving or check the wind and live ship traffic. In winter I can look up snow conditions, cross-country ski trails, paths that are cleared of snow, snowmobile routes and ice roads. On a longer trip I also want to know where I can get water or stop for lunch, so I've added springs, shelters, wilderness huts, campfire sites and swimming spots to the map.

I can use elevation data to estimate how hard a trail will be to ride uphill. Someone had to map the trail, but they didn't have to ride it in both directions and grade every climb. Polku calculates the gradients and combines them with what we know about the surface and technical difficulty. The National Land Survey of Finland also has trails that nobody has added to OpenStreetMap yet. I'd like to see those on my map as well.

You can select a trail, road, lake or other map feature to find out what's known about it. I think it's important that people can distinguish mapped information from estimates and see where data is missing. A blank spot on a map doesn't necessarily mean there's nothing there. That's something I've become quite familiar with over the years of contributing to OpenStreetMap.

## When is a feature finished?

I want to build one of the best outdoor maps and route planners in the world. If I'm going kayaking for the weekend, I'll compare Polku with the best paddling app I know. When I'm going mountain biking, I'll compare it with whichever service finds me the best rides. Why would I settle for a worse result in either sport just because I managed to fit both into the same app?

How far would I go out of my way to ride a trail I've never been on? I wouldn't cycle across Jyväskylä for a couple of hundred metres of singletrack. I'd happily go the same distance for an entire network of unfamiliar trails. Once I've imported my rides from Strava or Garmin, I can see what Polku suggests, how much of each ride would be new to me and whether the detour would be worth it.

If I ask Polku for three rides and all three go round the same lake with minor variations, I've really only got one option. If they go in completely different directions but two of them are mostly on tarmac, the choice is still obvious on a mountain bike. When I have a hard time deciding because I want to ride all three, I'm getting somewhere. In [my tests in Jyväskylä](/en/routing/), once the local network was ready, Polku compared {loops_tried_lo}–{loops_tried_hi} possible mountain bike rides and showed me three suggestions in {loops_on_lo}–{loops_on_hi} seconds.

For land routes I started with [BRouter](https://brouter.de/), the open source routing engine you can also use in OsmAnd and Locus Map. I compiled it to WebAssembly so I could calculate routes in a browser on my phone even without a connection. I've also been developing my own routing code using BRouter's data and cost models. Polku prepares the local road and trail network in the background so it can find a new route while my finger is still moving. It calculates the final route when I let go. For paddling and swimming I built a separate routing engine.

On my Samsung Galaxy S26 Ultra, calculating a ten-kilometre leg took about {about_phone_route_min}–{about_phone_route_max} seconds. I also tried asking Polku's routing server for a road cycling route from Helsinki to Oulu. In my December tests the initial route came back in about {about_long_route_after} seconds, down from {about_long_route_before}, with further refinements afterwards. On a mountain bike ride from Leppävaara to Nuuksio, preparing the local network on the device cut the time needed to calculate a preview from about {about_drag_before} seconds to {about_drag_after_ms} milliseconds.

I've spent an embarrassing number of hours on what happens when I move my finger a few millimetres across my phone screen. If the route follows my finger, I doubt anyone thinks about how many times the phone has recalculated it. If the line falls behind, you notice immediately. I wanted to find a way to measure that.

So I tried moving the same waypoint {drag_spots} times at a rate of {drag_per_second} moves a second. How often did a new route actually make it onto the screen? In [the Helsinki example](/en/routing/#speed-h), running BRouter on the device gave me {drag_hki_lines_old} updates. When Polku prepared the local network in advance and used it to preview the route as I dragged, I got {drag_hki_lines_new} updates in the same time. It's worth watching the two maps side by side. If I'd been working my way down a list of features, I could have ticked off dragging a route on the map long before I did any of this.

One of the hardest parts of this project for me as a designer is deciding what to put on a phone screen. If I'm going for an hour's walk, the last thing I want to do is go through all the settings I've spent my evenings adding to Polku. If I'm planning a week's trip, I can easily spend an entire evening looking at individual trails along the way. I open the same map in both cases.

## Why is Polku free?

When I added my first trails to OpenStreetMap, it never occurred to me that I'd end up building an entire mapping service on top of it. I can now sit at home in Jyväskylä and plan a trip on the other side of the world largely because someone else spent their spare time mapping the area where they live. I still think that's incredible.

Having studied economics and business administration and spent much of my career developing digital services, I understand what it costs to build and maintain them. I've paid for several mapping, route planning and weather services myself over the years. I have occasionally wondered how many separate subscriptions I need to plan a single trip, though. What bothers me most is the idea that being able to take a decent topographic map on a hike somewhere without mobile coverage might depend on whether you can afford a monthly subscription.

For me, developing Polku is first and foremost a hobby. I spend my spare time on it and pay for the servers, domain names and other running costs myself. In many ways it's very similar to how I used to spend my evenings contributing to OpenStreetMap. Once I'd taken the time to map a trail, anyone could use it.

I'd love to hear that someone took up a new hobby, ventured somewhere they'd never been or used Polku to plan a trip that would previously have required several paid services. I don't think your income should determine whether you can find your way safely outdoors. Polku is free to use and you don't need an account.

## What can we do with open data?

Besides OpenStreetMap, Polku uses a number of open mapping, weather and geospatial datasets. In Finland, [The National Land Survey](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data), [Finnish Meteorological Institute](https://en.ilmatieteenlaitos.fi/open-data), [Finnish Environment Institute](https://www.syke.fi/en), [Finnish Transport Infrastructure Agency](https://vayla.fi/en), [Fintraffic](https://www.fintraffic.fi/en) and the University of Jyväskylä's [LIPAS service](https://lipas.fi/) provide an enormous amount of useful data. Similar datasets are available in many other countries.

If you'd asked me when I started Polku whether I needed live train positions on the map, I probably would have asked what on earth I'd do with them. Then again, if I know when I'll reach a station on foot, why not check which train I can catch back towards my starting point? I can now do that in Finland and Norway. Finding a new source of data often gets me thinking about what I could do with it in combination with something I already have.

There's also a lot of open-source technology behind Polku, including [MapLibre](https://maplibre.org/) and BRouter. While developing it I've built tools of my own for automatically processing and distributing large geospatial datasets. Over time I'd like to contribute more to the wider geospatial community, whether that's through better map data, mapping tools, reusable algorithms or work on existing open-source projects.

The length of the [credits page](/en/credits/) gives you some idea of how many people's work goes into the map. I've listed the data providers, technologies and licences there as well.

## Where do I want to take Polku?

I wonder how many places I'd have loved to visit I've cycled straight past over the years, simply because I had no idea what was a few hundred metres down a side road. I'd like Polku to tell me while I'm still at the junction. Better yet, I'd like it to suggest a ride that takes in a few of those places while I'm still at home deciding where to go.

I can already import my activities, see where I've been, ask for routes on unfamiliar trails and use my own pace to estimate how long a ride will take. I'd like to find out how much more accurate I could make that estimate if I took into account how fast I actually ride on different types of trails and in different conditions.

I want to develop offline use, navigation, three-dimensional maps, water sports, winter sports, mobile apps and integrations with Garmin, Strava and other outdoor services further. There's still a lot of interesting potential in water sports in particular, such as tides, currents, worldwide bathymetry and different weather models.

[Polku already works worldwide](https://polkumap.com/). I've put particular effort into the availability, detail and performance of map data in Finland, Sweden, Norway and Estonia. Polku distributes geospatial datasets for those countries from its own servers, making the map faster and less dependent on outside services. Alongside worldwide datasets, Polku also draws on national and local sources, such as the National Land Survey's topographic map in Finland, [Kartverket's maps](https://www.kartverket.no/) in Norway and the official maps of many other countries.

Looking at the [feature list](/en/features/), I can see that Polku already does considerably more than I imagined when I started. At the same time I have a feeling I'm only getting started. The more I learn about the data available in different countries and what people actually use a map for, the longer my own to-do list gets.

## Feedback and ideas

If you try Polku, I'd love to hear what you set out to do and how it went. If you asked for a mountain bike ride and wouldn't have ridden any of the suggested routes in a million years, I'd be very interested to see where you would have ridden instead and why. That kind of feedback is incredibly useful to me.

I'd also like to hear about places you've discovered with Polku and things you've always wished a map could do. That's how I ended up building one in the first place. I hope you enjoy using it outdoors as much as I enjoy building it.

**Tommi Contursi**

[GitHub](https://github.com/TommiContursi) · [LinkedIn](https://fi.linkedin.com/in/tommicontursi/) · [feedback@polkumap.com](mailto:feedback@polkumap.com)

**[Explore Polku](https://polkumap.com/)**

Found a problem or have an idea? [Send feedback]({{< relref "feedback" >}}).
