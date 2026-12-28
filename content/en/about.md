---
title: "About Polku | Free Outdoor Map and Route Planner"
description: "Explore the features of Polku, a free worldwide outdoor map and route planner, and learn why Tommi Contursi is building it."
translationKey: "about"
layout: "plain"
kind: "Polku"
h1: "About Polku"
lede: "Polku is a free outdoor map and multi-sport route planner that brings detailed maps, weather forecasts and trip planning together. It works worldwide in your browser, with nothing to install and no account."
---

I'm [Tommi Contursi](https://github.com/TommiContursi) and I build [Polku](https://polkumap.com/) in my spare time in Jyväskylä, Finland. I've always loved maps and over the years I've spent a fair amount of time planning mountain bike rides, road rides, paddling trips and trail runs. I started Polku because I wanted to plan all of them on the same map. It turns out I enjoy building a map at least as much as I enjoy getting out and using it.

Although Polku started in Finland, I wanted to build a map that I could use anywhere. Today it includes official topographic maps for countries such as Switzerland, France and the United States, international depth data, and worldwide routing and weather forecasts. The [features page](/en/features/) gives a much more detailed overview of what Polku can do.

## How it all started

I've always been fascinated by maps. As a kid I could spend hours studying them. I also used to draw maps of imaginary places in a squared notebook, very much in the style of the maps in *The Lord of the Rings*. I can still spend an entire evening exploring the trails, rivers and lakes of an area I have no particular plans to visit. I remember how incredible it was to open Google Earth for the first time and explore almost anywhere on the planet. What I particularly liked about OpenStreetMap was that if something was missing, I could put it on the map myself.

I started contributing to [OpenStreetMap](https://www.openstreetmap.org/) in 2010, when even Espoo was still largely a blank space on the map. I recorded my own routes with GPS devices and used the GPX tracks to fill in the map. Mountain biking in particular led me to map a lot of trails and their characteristics. A couple of years ago I also made [a mountain biking map style for the JOSM editor](https://github.com/TommiContursi/MTB-TrailMap-JOSM-Style), which makes it easier to see technical difficulty, uphill grades, width, visibility and surface when editing the map, as well as which trails are still missing that information.

I'm into mountain biking, gravel and road cycling, and climbing. Over the years I've used a number of excellent mapping, routing and weather services, including [Trailmap](https://trailmap.fi/), [Strava](https://www.strava.com/), [Komoot](https://www.komoot.com/), [Windy.app](https://windy.app/), [Orca](https://getorca.com/) and the [maps of the National Land Survey of Finland](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data). Each has its strengths, but I often ended up using several of them to plan a single trip. Quite often one service had a great feature that I wished I could combine with another service's map or route planner. Sometimes I also wondered why a feature that seemed particularly useful to me didn't really exist anywhere.

When paddling, my needs were a little different from cycling. I wanted to see the route, depths and fairways on the same map, and find out which way the wind would be blowing by the time I reached open water. An ordinary weather forecast tells you how the wind changes throughout the day, but when planning a trip I'm more interested in what that means at the particular place I'm heading to. What if I left an hour later, went around an island the other way or took a longer break? Would I have less of a headwind on the way back? How would the wind affect my speed, and how would that in turn affect the conditions I'd encounter later?

The more I thought about these things, the more ideas I had about what could be done by combining map data, route planning and weather forecasts. I also began wondering why I couldn't plan a trip lasting several days, involving several different sports, on the very same map.

## A bit about me and how Polku is built

I made my first computer games in 1999 when I was twelve and started my first job in graphic design at fifteen. Since then I've worked in media, graphic design, web services and digital products. I have a master's degree in economics and business administration, specialising in information systems science, and I've worked at [Nordic Business Forum](https://www.nbforum.com/) since 2017, where I now head digital development and IT. Although I still get to do plenty of interesting things with technology at work, the development of AI, and particularly AI coding agents, reignited my enthusiasm for building products of my own.

I mainly use [OpenAI Codex](https://developers.openai.com/codex/), [Claude Code](https://code.claude.com/) and [Google Antigravity](https://antigravity.google/) to develop Polku. They've allowed me to take on a considerably more ambitious project in my spare time than I'd have contemplated even a short while ago. For the first time in years I have a feeling that my technical abilities are starting to catch up with my imagination.

The first version of Polku was released on 2026-10-12. By 2026-10-14 it could already plan trips combining different sports, with stops and overnight stays across several days. During the first two months I also built geospatial data infrastructure, developed water routing, incorporated national map datasets and spent a great deal of time making existing features faster and testing them. You can follow the development in [Polku's changelog](/en/changelog/).

Polku currently takes up practically all my spare time. Fortunately, it's a project I genuinely enjoy working on. Whenever I get something interesting working, I usually come up with several more ideas for things I could do with it.

## What can you do with one map?

Imagine cycling to the shore of a lake, paddling around the islands, spending the night on one of them and going for a run the following morning before continuing your trip. [In Polku you can plan the entire trip together](https://polkumap.com/?v=1&r=wxdnJwdzvCvhAf%40~f%40onE~H%7BfA&m=awa&s=mpu&a=mtb). Each leg can have its own sport, route style and speed, and you can include stops, changeovers and overnight stays. Polku works out when you're likely to reach each place, helps you find somewhere to spend the night and shows the weather forecast along the way.

One of the things I'm particularly excited about is combining route planning with the weather. [Polku](https://polkumap.com/?v=1&r=kfjvJkgbpCb%60%40juEfaAfcEzJfh%40&m=awa&a=gravel&s=gpu) looks at the forecast for when you're actually expected to reach each point along your route, and the wind can in turn affect your estimated speed. You can compare departure times to see when you'd encounter the least rain, headwind, waves or other unfavourable conditions for your particular sport. You can also plan around when you'd like to arrive, or find out how much of your trip would take place after dark.

I've developed a separate routing engine for travelling on water, which takes into account exposure to wind, estimated waves, depths, obstacles, fairways, reeds and rapids where the relevant data is available. [You can adjust the routing to your craft and preferences](/en/guides/paddling-route/), and the route can also include carries over land. When paddling it often makes sense to stay close to the shore or take advantage of the shelter provided by islands, so water routing presents quite a few interesting problems to solve. Use official nautical charts and assess the actual conditions on the water before setting out.

[When mountain biking, routing](/en/mtb-map/) can take account of technical trail difficulty, uphill grades and different road and trail surfaces. You can inspect the route on an interactive elevation profile and colour it by different characteristics. That lets you see what sort of terrain you'll encounter, where the steepest climbs are or how much of the trip is on paved roads.

You can also draw a route freehand or trace existing trails with your finger. Different legs can have different route styles, and you can compare alternatives or reshape the route by dragging it on the map. If you haven't got a particular destination in mind, you can ask [Polku to suggest round trips](/en/routing/#routing-results) based on your preferred length, duration, terrain and other preferences. I particularly like the idea that a tool like this can help you discover new trails even in an area you've been exploring for years.

You can save planned routes on your device or share them with a link. For a watch or a bike computer, Polku makes a file that suits it, and the file for a Garmin, a Suunto or a Wahoo has the turns in it too. You can bring in GPX, KML, FIT and TCX files from other apps. Maps, routes and routing data can be downloaded to your device for use in areas without a connection.

## A map that's interesting to explore

I want Polku's map to be interesting to use even when you're not planning a particular trip. You can explore detailed topographic maps, aerial imagery, contours at metre intervals, terrain gradients, different forest types, waterways, buildings and natural features. You can switch to a three-dimensional view and explore the Norwegian mountains, the fells around Kilpisjärvi or [the landscapes of Koli](https://polkumap.com/?sport=mtb#12.3/63.08/29.80/0/45) in a very different way from a traditional flat map.

One particularly fun feature is calculating the position of the sun and the shadows it casts. You can see how the landscape is illuminated at different times of day and how hills, trees and buildings affect where the sunlight falls. It's useful for choosing a place to stop, planning photography or just exploring the map. After dark you can see which streets and trails are lit, and check sunrise and sunset times.

Polku shows animated wind, rain radar, lightning, snow conditions, vessel traffic and road conditions. In winter you can look for ski tracks, paths maintained in winter, snowmobile trails and ice roads. Snow data can also be used to visualise the landscape and assess conditions along a route. The map includes lean-tos, wilderness huts, campfire sites, springs, swimming spots, official outdoor routes and many other places useful to people spending time outdoors.

What I find particularly interesting is the new information that can be derived by combining datasets. Elevation data can be used to calculate the gradient of a trail even where that information hasn't been explicitly mapped in OpenStreetMap. Combined with information on its surface and technical difficulty, that gives you a much better idea of what the trail might be like to ride. The same map can also show trails from the National Land Survey of Finland that haven't yet been mapped in OpenStreetMap.

You can select a trail, road, lake or other map feature to find out what's known about it. I think it's important that people can distinguish mapped information from estimates and see where data is missing. A blank spot on a map doesn't necessarily mean there's nothing there. That's something I've become quite familiar with over the years of contributing to OpenStreetMap.

## What kind of service do I want to build?

I'd like to build one of the best outdoor maps and route planners in the world. I've spent quite a bit of time thinking about what that would actually mean. If all I ever did was paddle, I couldn't care less how good Polku was at planning mountain bike rides. Of all the maps I know, would I choose it to plan a weekend in my kayak? And which one would I open after work if I wanted to find a trail near home that I hadn't ridden yet? I'd like the answer to both questions to be Polku.

One question I've had to give rather more thought to than I expected is how far I'd be willing to go out of my way to ride an unfamiliar trail. Give new trails enough weight in the calculation and I could end up riding halfway across town for a few hundred metres of singletrack. On the other hand, I'd happily ride a little further to explore a whole network of trails I'd never been on. One of the pleasures of building Polku is that I can try both approaches, compare the suggestions with my own rides and keep adjusting the calculation until I'd actually want to ride the routes it comes up with.

Routing is a good example of how far the development of an individual feature can go. The starting point for Polku's land routing is the open-source [BRouter](https://brouter.de/), which can also be used with apps such as OsmAnd and Locus Map. For Polku, it has been compiled to WebAssembly so routes can be calculated directly in the browser without a server connection, and I've been developing a routing engine of my own on top of its data and cost models. Polku prepares the area's routing graph in the background and uses hierarchical search to calculate routes quickly. Work has also gone into accelerating server-side routing, downloadable regional routing data for offline use, and displaying a quick initial route that can be refined afterwards. On water, Polku uses its own routing engine, independent of BRouter.

In my measurements on a Samsung Galaxy S26 Ultra, a ten-kilometre leg took around {about_phone_route_min}–{about_phone_route_max} seconds to calculate. In December tests, the first road cycling route from Helsinki to Oulu came back from Polku's own routing server in about {about_long_route_after} seconds instead of {about_long_route_before}, with the route refined afterwards. When editing a mountain bike route from Leppävaara to Nuuksio, calculating the temporary line as a waypoint was dragged went from around {about_drag_before} seconds to {about_drag_after_ms} milliseconds once the area's routing graph was prepared on the device. The final route is calculated when you let go. In tests of mountain biking round trips in Jyväskylä, Polku evaluated {loops_tried_lo}–{loops_tried_hi} possible round trips and presented three to compare in {loops_on_lo}–{loops_on_hi} seconds. You can compare measurements and see how the route follows your finger on the [routing page](/en/routing/).

If I ask Polku for three rides and all three go round the same lake with minor variations, I've really only got one option. If they go in completely different directions but two of them are mostly on tarmac, it's still a fairly easy choice on a mountain bike. When I have a hard time deciding because I'd quite like to ride all three, I'm getting somewhere. The faster Polku can calculate a single route, the more alternatives it can compare in the same amount of time.

Displaying a worldwide map is relatively easy, but getting to know each country's local data is another job altogether. I want people to be able to find interesting places and trails, plan routes, use local map data and have as smooth an experience as in Finland. When adding a sport, the interesting part is figuring out what people who practise it actually need. Mountain bikers, road cyclists, paddlers and hikers have quite different ideas of what makes a good route.

One of the biggest design challenges is making all this work while keeping the service easy to use. I'd like Polku to be as useful to someone planning their first outdoor trip as to an experienced adventurer planning a week-long hike or a multi-sport expedition. A versatile application shouldn't mean that everyone has to learn dozens of features and settings. This is where I get to draw on a lot of my previous experience in graphic design, user interfaces and digital product development.

I've spent a fairly ridiculous amount of time on what happens when I move my finger a few millimetres across my phone screen. If the route follows my finger, I doubt anyone gives a second thought to how often the phone is working out a new route. If it lags behind, you notice immediately. It turns out that timing a single route calculation tells you surprisingly little about what it's like to drag a route across a map.

So I tried moving the same waypoint {drag_spots} times at a rate of {drag_per_second} moves a second. How often did a new route actually make it onto the screen? In [the Helsinki example](/en/routing/#speed-h), running BRouter on the device gave me {drag_hki_lines_old} updates. When Polku prepared the local network in advance and used it to preview the route as I dragged, I got {drag_hki_lines_new} updates in the same time. It's worth watching the two maps side by side. If I'd been working my way down a list of features, I could have ticked off dragging a route on the map long before I did any of this.

## Why is Polku free?

I've been contributing to OpenStreetMap since the days when entire residential areas and huge numbers of roads and trails were still missing from the map. When I think about what OpenStreetMap looked like then and everything that can be done with its data now, the progress has been quite incredible. Much of that is thanks to volunteers who have spent their own time building a shared map.

Many commercial mapping and outdoor services now use that same open data. With a background in economics and business administration, I understand the business opportunities in a service like this, how it could be commercialised and how money could be made through subscriptions and paid features. I also understand that developing and maintaining a high-quality service costs money, and using open data doesn't mean that everything built on top of it has to be free.

I've paid for several different outdoor, mapping and weather services myself over the years. At times it's felt a little absurd how many separate paid subscriptions you might need to have decent topographic maps, versatile route planning, detailed weather information and the ability to use maps offline. Putting features that can matter to someone's safety outdoors behind a paywall goes quite strongly against my own values. I wouldn't want to build that kind of service myself.

Polku is first and foremost a hobby for me. Although it currently takes up almost all my spare time and I pay for its servers, domains and other development costs myself, the idea isn't all that different from how I used to spend my spare time contributing to OpenStreetMap. I was spending my time building something that anyone could use then, too. Now I can do much the same thing in a slightly different way, drawing on the skills I've acquired over the years and the technology available today.

I'd love it if Polku helped someone discover a new hobby, venture out to explore new places or plan a trip for which they'd previously have needed several paid services. I don't think exploring the outdoors, finding your way and staying safe should depend on your income. Polku's essential features will remain free and accessible to everyone without an account.

## What can we do with open data?

Besides OpenStreetMap, Polku uses a number of open mapping, weather and geospatial datasets. We're in a rather fortunate position in Finland in this respect. [The National Land Survey](https://www.maanmittauslaitos.fi/en/maps-and-spatial-data), [Finnish Meteorological Institute](https://en.ilmatieteenlaitos.fi/open-data), [Finnish Environment Institute](https://www.syke.fi/en), [Finnish Transport Infrastructure Agency](https://vayla.fi/en), [Fintraffic](https://www.fintraffic.fi/en) and the University of Jyväskylä's [LIPAS service](https://lipas.fi/) provide an enormous amount of useful data. Similar datasets are available in many other countries.

I really enjoy exploring what data is available and what could be done by combining it. Many of Polku's features involve using information collected for different purposes together in ways the individual data providers might not have considered. Getting familiar with a new dataset quite often gives me ideas for entirely new features.

There's also a lot of open-source technology behind Polku, including [MapLibre](https://maplibre.org/) and BRouter. While developing it I've built tools of my own for automatically processing and distributing large geospatial datasets. Over time I'd like to contribute more to the wider geospatial community, whether that's through better map data, mapping tools, reusable algorithms or work on existing open-source projects.

It's worth remembering how many people's work goes into a service like Polku. Although I'm developing the application myself, much of what makes it possible is the work that countless other people have put into open map data, research and technology over the years. You'll find the details of the datasets, technologies and their licences on the [data, credits and licences page](/en/credits/).

## Where do I want to take Polku?

In the long run I'd like to build one service you can use at every stage of spending time outdoors. From the moment you start wondering where you might go next, through discovering places, planning a route, checking the conditions, navigating and recording your activity, to exploring your own trips and experiences afterwards.

I'm interested in things like using your past trips to discover areas you haven't explored yet, or using your actual speeds in different terrain and conditions to plan future routes. It would be great if the service could gradually learn the sorts of routes you like and what a realistic pace for you is in different terrain. Some of this already works. You can add your own activities to Polku, see on the map where you've been, ask for routes on trails you haven't tried yet, and have your routes timed at the pace of your own trips.

I want to develop offline use, navigation, three-dimensional maps, water sports, winter sports, mobile apps and integrations with Garmin, Strava and other outdoor services further. There's still a lot of interesting potential in water sports in particular, such as tides, currents, worldwide bathymetry and different weather models.

[Polku already works worldwide](https://polkumap.com/). I've put particular effort into the availability, detail and performance of map data in Finland, Sweden, Norway and Estonia. Polku distributes geospatial datasets for those countries from its own servers, making the map faster and less dependent on outside services. Alongside worldwide datasets, Polku also draws on national and local sources, such as the National Land Survey's topographic map in Finland, [Kartverket's maps](https://www.kartverket.no/) in Norway and the official maps of many other countries.

One of the most interesting aspects of developing a worldwide mapping service is exploring what open datasets are available in different countries. I don't want to simply display the same global map everywhere if local sources can provide much more detailed and useful information. Terrain, conditions and ways of spending time outdoors vary enormously around the world. It's precisely these differences that make the development interesting.

Polku already has a lot of features and combinations of features that I'd previously wished for in the map services I used. At the same time I feel like I'm only beginning to discover what's possible with a service like this. The more I learn about different datasets, technologies and the ways people spend time outdoors, the more ideas I get. That's one of my favourite things about the project. For a closer look at what Polku can do today, see the [full list of features](/en/features/).

## Feedback and ideas

I'd really love to hear about other people's experiences with Polku, ideas for new features, suggestions for map data and feedback on things that could be done better. Although I'm developing Polku myself, I don't want to develop it solely from my own perspective. People who practise different sports and spend time in different environments have a wealth of experience and knowledge that I don't have.

It would be particularly nice to hear if Polku helped you discover a new place, led you to an interesting trip or allowed you to replace a service you'd previously used. Or if you've ever used another mapping service and wondered why something couldn't be done better. That's how the whole idea for Polku came about in the first place. I hope you enjoy using Polku outdoors as much as I enjoy building it.

**Tommi Contursi**

[GitHub](https://github.com/TommiContursi) · [LinkedIn](https://fi.linkedin.com/in/tommicontursi/) · [feedback@polkumap.com](mailto:feedback@polkumap.com)

**[Explore Polku](https://polkumap.com/)**

Found a problem or have an idea? [Send feedback]({{< relref "feedback" >}}).
