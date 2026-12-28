---
title: "About Polku | Free Outdoor Map and Route Planner"
description: "Explore the features of Polku, a free worldwide outdoor map and route planner, and learn why Tommi Contursi is building it."
translationKey: "about"
layout: "plain"
kind: "Polku"
h1: "About Polku"
lede: "Polku is a free outdoor map and route planner. You can plan a trip that takes you several days by bike and kayak and see what the weather is likely to be like along the way. It works worldwide in your browser, with nothing to install and no account required."
---

I'm [Tommi Contursi](https://github.com/TommiContursi) and I develop [Polku](https://polkumap.com/) in my spare time in Jyväskylä, Finland. I originally started working on it because I wanted to be able to plan my mountain bike rides, road rides, paddling trips and trail runs on the same map. I also liked the idea of being able to use the map I was familiar with at home wherever I happened to be travelling.

One of the things I'm still quite excited about is that I can plan a hike from France to Switzerland with the official topographic maps of both countries side by side. I can check the weather along the entire route and even see where I'd get caught in the rain if I left a couple of hours later. I've since added everything from depth contours for lakes in Canada to live train positions in Norway, so I put together a separate page with [Polku's features](/en/features/).

## How it all started

I've always been fascinated by maps. As a kid I could spend hours studying them. I also used to draw maps of imaginary places in a squared notebook, very much in the style of the maps in *The Lord of the Rings*. I can still spend an entire evening exploring the trails, rivers and lakes of an area I have no particular plans to visit. I remember how incredible it was to open Google Earth for the first time and explore almost anywhere on the planet. What I particularly liked about OpenStreetMap was that if something was missing, I could put it on the map myself.

I started contributing to [OpenStreetMap](https://www.openstreetmap.org/) in 2010, when entire neighbourhoods in Espoo, Finland, were still missing from the map. I'd record my mountain bike rides with a GPS device and use the GPX tracks to draw in the trails when I got home. A couple of years ago I made [a mountain biking map style for the JOSM editor](https://github.com/TommiContursi/MTB-TrailMap-JOSM-Style) to see at a glance which trails are still missing information. As I edit the map I can see what's been recorded about each trail's technical difficulty, width, visibility and surface, as well as the steepness of the climbs.

I'm into mountain biking, gravel and road cycling, and climbing. Over the years I've used a number of excellent mapping, routing and weather services, including [Trailmap](https://trailmap.fi/), [Strava](https://www.strava.com/), [Komoot](https://www.komoot.com/), [Windy.app](https://windy.app/), [Orca](https://getorca.com/) and the [maps of the National Land Survey of Finland](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data). I've often ended up using several of them to plan a single trip, wishing I could use a feature I liked in one with the map or the route planner in another. Every now and then I'd come across something I thought would be very useful and couldn't find anywhere.

When planning a paddling trip, for example, I'd have liked to see the route, depth contours and fairways on the same map as the wind forecast for the time I'd be crossing each stretch of open water. I could find all that information, but I still had to work out roughly when I'd be making each crossing and look up the forecast for that particular place and time. It occurred to me that once I'd told the route planner where I was going, when I was leaving and how fast I usually paddled, it had just as much information to go on as I did.

I'd have loved to see how much difference it would make if I paddled round the other side of an island or left a couple of hours later, without having to go through the whole exercise again. Quite a few of Polku's features started with me getting sidetracked while planning a trip and wondering how I could get the map to work something out for me.

## How I ended up building my own map

I made my first computer games in 1999 when I was twelve and started my first job in graphic design at fifteen. Since then I've worked in media, graphic design, web services and digital products. I have a master's degree in economics and business administration, specialising in information systems science, and I've worked at [Nordic Business Forum](https://www.nbforum.com/) since 2017, where I now head digital development and IT.

I've always enjoyed building things of my own and working with AI coding agents has got me back into it in a big way. I mainly use [OpenAI Codex](https://developers.openai.com/codex/), [Claude Code](https://code.claude.com/) and [Google Antigravity](https://antigravity.google/). Until recently it wouldn't have occurred to me to spend my evenings developing a routing engine for paddling. Now I can try several ways of solving the same problem, measure the difference and start over if I come up with a better idea.

I released the first version of Polku on 2026-10-12. By 2026-10-14 I could already plan a trip lasting several days, switch sports along the way and allow time for breaks and overnight stays. In the first two months I also built the tools I use to process and distribute the map data, added national topographic maps and worked on the routing engine for paddling. A good deal of that time went into testing and speeding up things that already worked. You can see what I've been working on lately in [Polku's changelog](/en/changelog/).

## What can you do with one map?

If I cycle to a lake, paddle out to an island, spend the night there and go for a run in the morning, as far as I'm concerned I've been on one trip. I've never understood why I'd have to plan it as several separate routes. [Here's what that trip looks like in Polku](https://polkumap.com/?v=1&r=wxdnJwdzvCvhAf%40~f%40onE~H%7BfA&m=awa&s=mpu&a=mtb). I can choose a sport, route style and pace for each leg, allow time to change sports and add stops and overnight stays. Polku can also suggest places to spend the night.

What I originally wanted from the [route forecast](https://polkumap.com/?v=1&r=kfjvJkgbpCb%60%40juEfaAfcEzJfh%40&m=awa&a=gravel&s=gpu) was the weather at each point along the way at the time I expected to get there. Then it occurred to me that it works both ways. Paddling into a headwind slows me down, so I need a later forecast for the next crossing. I can now change the departure time and see what that does to the duration of the trip and how much of it I'd spend in the rain, in a headwind, in rough water or in the dark. I can also work backwards from the time I want to arrive.

I built a separate routing engine for paddling. Given a choice of going either way around an island, I'd happily paddle further to stay on the sheltered side. Polku takes [my choice of boat and routing preferences](/en/guides/paddling-route/) into account, along with the available information on wind exposure, estimated waves, water depth, rocks, fairways, reeds and rapids. It can even include a stretch where I need to carry my kayak from one lake to the next. Always check official nautical charts and assess the actual conditions on the water.

Two routes can have exactly the same amount of climbing, but [when I'm planning a mountain bike ride](/en/mtb-map/) it makes a considerable difference to me whether I'm going uphill on a gently sloping forest road or a steep, technical trail. That's why I wanted to be able to colour the elevation profile by surface and trail difficulty. I can also use that information when deciding which trails I'd like Polku to favour in the first place.

Sometimes I know exactly which trails I want to ride. I can trace them with my finger, drag the route, change the route style for part of the ride or draw a missing stretch freehand. More often I know how much time I have and what sort of terrain I feel like riding. That's when I ask [Polku to suggest a few rides](/en/routing/#routing-results).

I can save a route on my device, share it with friends as a link or export it to my watch or bike computer. Polku includes turn-by-turn directions in the files it creates for Garmin, Suunto and Wahoo devices. I can also open GPX, KML, FIT and TCX files from other apps and download the maps, routes and routing data I'll need if I'm going somewhere without mobile coverage.

## Sometimes I just want to look at the map

I can easily spend an evening looking at a map of a place I have no plans to visit. I'll start somewhere in the mountains of Norway, up in Kilpisjärvi or on [the hills above Lake Pielinen in Koli](https://polkumap.com/?sport=mtb#12.3/63.08/29.80/0/45), switch between the topographic map and aerial imagery, turn the terrain around in 3D and follow a trail to see where it goes. I can check the type of forest, see how steeply the hillside drops towards the lake and, in places, see contours at one-metre intervals.

I can look up the time of sunset almost anywhere. What I want to know is when the sun will disappear behind that particular hill and whether the spot where I'm thinking of pitching my tent will still get the evening sun. In Polku I can change the time and watch the shadows of hills, trees and buildings move across the map. After dark I can see which streets and trails have lights.

In summer I might use the rain radar and lightning observations to see which way a thunderstorm is moving or check the wind and live ship traffic. In winter I can look up snow conditions, cross-country ski trails, paths that are cleared of snow, snowmobile routes and ice roads. On a longer trip I also want to know where I can get water or stop for lunch, so I've added springs, shelters, wilderness huts, campfire sites and swimming spots to the map.

I can use elevation data to estimate how hard a trail will be to ride uphill. Someone had to map the trail, but they didn't have to ride it in both directions and grade every climb. Polku calculates the gradients and combines them with what we know about the surface and technical difficulty. The National Land Survey of Finland also has trails that nobody has added to OpenStreetMap yet. I'd like to see those on my map as well.

When I tap a trail, road or lake on the map, I'd like to know what someone has taken the trouble to record, what Polku has been able to work out from other data and what we simply don't know. I wouldn't assume a trail was easy to ride just because nobody had graded it. If there's one thing I've learnt from contributing to OpenStreetMap over the years, it's how much there can be in a blank spot on a map.

## When is a feature finished?

I'd like to build one of the best outdoor maps and route planners in the world. Something I've given a lot of thought to is that I could quite easily end up with all the features I use in several different apps and still carry on using exactly the same apps I do now. If I can plan better mountain bike rides with one of them, of course I'll use it. And when I'm planning a weekend away in my kayak, I'll be comparing Polku with the best paddling app I know.

One of the things I've found surprisingly difficult to work out is how far I'd be willing to go out of my way to ride a trail I've never been on. I doubt I'd cycle across Jyväskylä for a couple of hundred metres of singletrack, but I'd happily go just as far for a whole network of trails I'd somehow missed. Having imported my rides from Strava or Garmin, I can see what Polku suggests, how much of each ride would be new to me and whether I'd consider it worth the detour.

If I ask Polku for three rides and all three go round the same lake with minor variations, I've really only got one option. If they go in completely different directions but two of them are mostly on tarmac, the choice is still obvious on a mountain bike. When I have a hard time deciding because I want to ride all three, I'm getting somewhere. In [my tests in Jyväskylä](/en/routing/), once the local network was ready, Polku compared {loops_tried_lo}–{loops_tried_hi} possible mountain bike rides and showed me three suggestions in {loops_on_lo}–{loops_on_hi} seconds.

For land routes I started with [BRouter](https://brouter.de/), the open source routing engine you can also use in OsmAnd and Locus Map. I compiled it to WebAssembly so I could calculate routes in a browser on my phone even without a connection. I've also been developing my own routing code using BRouter's data and cost models. Polku prepares the local road and trail network in the background so it can find a new route while my finger is still moving. It calculates the final route when I let go. For paddling and swimming I built a separate routing engine.

On my Samsung Galaxy S26 Ultra, calculating a ten-kilometre leg took about {about_phone_route_min}–{about_phone_route_max} seconds. I also tried asking Polku's routing server for a road cycling route from Helsinki to Oulu. In my December tests the initial route came back in about {about_long_route_after} seconds, down from {about_long_route_before}, with further refinements afterwards. On a mountain bike ride from Leppävaara to Nuuksio, preparing the local network on the device cut the time needed to calculate a preview from about {about_drag_before} seconds to {about_drag_after_ms} milliseconds.

I've spent a fairly ridiculous amount of time on what happens when I move my finger a few millimetres across my phone screen. I doubt anyone gives much thought to how many times the phone recalculates a route as long as the line follows their finger. You do notice as soon as it starts to lag, though, so I was interested in measuring how many of those routes you actually get to see.

I tried moving the same waypoint {drag_spots} times at a rate of {drag_per_second} moves per second. In [the Helsinki example](/en/routing/#speed-h), the line on the map updated {drag_hki_lines_old} times with BRouter calculating the route on the device. When Polku prepared the local network in advance and used it to preview the route as I dragged, I got {drag_hki_lines_new} updates in the same time. You can see the difference if you watch the two maps side by side. Had you asked me before I started working on any of this whether you could edit a route by dragging it on the map, my answer would of course have been yes.

One of the hardest parts of this project for me as a designer is deciding what to put on a phone screen. If I'm going for an hour's walk, the last thing I want to do is go through all the settings I've spent my evenings adding to Polku. If I'm planning a week's trip, I can easily spend an entire evening looking at individual trails along the way. I open the same map in both cases.

## Why is Polku free?

When I added my first trails to OpenStreetMap, it never occurred to me that I'd end up building an entire mapping service on top of it. I can now sit at home in Jyväskylä and plan a trip on the other side of the world largely because someone else spent their spare time mapping the area where they live. I still think that's incredible.

Having studied economics and business administration and spent much of my career developing digital services, I understand what it costs to build and maintain them. I've paid for several mapping, route planning and weather services myself over the years. I have occasionally wondered how many separate subscriptions I need to plan a single trip, though. What bothers me most is the idea that being able to take a decent topographic map on a hike somewhere without mobile coverage might depend on whether you can afford a monthly subscription.

For me, developing Polku is first and foremost a hobby. I spend my spare time on it and pay for the servers, domain names and other running costs myself. In many ways it's very similar to how I used to spend my evenings contributing to OpenStreetMap. Once I'd taken the time to map a trail, anyone could use it.

I'd love to hear that someone took up a new hobby, ventured somewhere they'd never been or used Polku to plan a trip that would previously have required several paid services. I don't think your income should determine whether you can find your way safely outdoors. Polku is free to use and you don't need an account.

## What can we do with open data?

Besides OpenStreetMap, Polku uses a number of open mapping, weather and geospatial datasets. In Finland, [The National Land Survey](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data), [Finnish Meteorological Institute](https://en.ilmatieteenlaitos.fi/open-data), [Finnish Environment Institute](https://www.syke.fi/en), [Finnish Transport Infrastructure Agency](https://vayla.fi/en), [Fintraffic](https://www.fintraffic.fi/en) and the University of Jyväskylä's [LIPAS service](https://lipas.fi/) provide an enormous amount of useful data. Similar datasets are available in many other countries.

I doubt I'd have thought of adding live train positions in Finland and Norway to an outdoor map when I started working on Polku. But if I'm planning a hike that takes me past a railway station and I already have a fairly good idea of when I'll get there, I'd love to know whether I could catch a train back. I can now tap the station and Polku will look up the first direct train heading back towards my starting point after I expect to arrive. I can also follow the trains on the map and see how late they're running.

I also rely on a number of open source projects, including [MapLibre](https://maplibre.org/) and BRouter. I've had to work out how to automate the processing and distribution of fairly large amounts of map data myself, and I'd be delighted if some of the tools or algorithms I've developed turned out to be useful to others. I'd also like to spend more time contributing to the maps and open source projects I've benefited from so much.

The length of the [credits page](/en/credits/) gives you some idea of how many people's work goes into the map. I've listed the data providers, technologies and licences there as well.

## Where do I want to take Polku?

I sometimes wonder how often I've cycled straight past a place I'd have loved to visit simply because I had no idea what was a few hundred metres down a side road. I'd like Polku to tell me about it while I'm still at the junction. Even better, it could suggest a ride that takes in a few of those places while I'm still at home deciding where to go.

I can already import my activities, see where I've been, ask for routes on unfamiliar trails and use my own pace to estimate how long a ride will take. I'd like to find out how much more accurate I could make that estimate if I took into account how fast I actually ride on different types of trails and in different conditions.

One of the things I'd like to explore with paddling is how much difference tides and currents would make to the route I'd choose and when I'd want to set off. I'd love to try that in different parts of the world and compare the weather models and depth data available in each place. I also have plenty of ideas for offline maps, navigation, 3D maps, winter sports and mobile apps, and I'd like to make it easier to use Polku with Garmin, Strava and other services.

[Polku already works worldwide](https://polkumap.com/). In Finland, Sweden, Norway and Estonia I've spent a lot of time working out how much detail I can put on the map and still have it load quickly. I serve map data for those countries from Polku's own servers, which also makes the map less dependent on other services. Alongside the worldwide datasets I like to use local maps where I can, such as the topographic map from the National Land Survey of Finland and [Kartverket's maps](https://www.kartverket.no/) in Norway.

Looking at the [feature list](/en/features/), I can see that Polku already does considerably more than I imagined when I started. At the same time I have a feeling I'm only getting started. The more I learn about the data available in different countries and what people actually use a map for, the longer my own to-do list gets.

## Feedback and ideas

If you try Polku, I'd love to hear what you set out to do and how it went. If you asked for a mountain bike ride and wouldn't have ridden any of the suggested routes in a million years, I'd be very interested to see where you would have ridden instead and why. That kind of feedback is incredibly useful to me.

I'd also like to hear about places you've discovered with Polku and things you've always wished a map could do. That's how I ended up building one in the first place. I hope you enjoy using it outdoors as much as I enjoy building it.

**Tommi Contursi**

[GitHub](https://github.com/TommiContursi) · [LinkedIn](https://fi.linkedin.com/in/tommicontursi/) · [feedback@polkumap.com](mailto:feedback@polkumap.com)

**[Explore Polku](https://polkumap.com/)**

Found a problem or have an idea? [Send feedback]({{< relref "feedback" >}}).
