---
title: "How to plan a route on the map, step by step | Polku"
description: "Plan a route in Polku: choose your sport and route style, compare alternatives, check the alerts and the weather, then save it. And see what the router does."
translationKey: "guide-plan"
layout: "guide"
open: "/?sport=mtb#12.2/60.305/24.52"
kind: "Guide"
h1: "Plan a route on the map"
short: "From your sport and route style to alternatives, alerts and a route on your watch."
lede: "Two taps are enough for a route. This guide shows how to get the trails, roads and climbs you want into it, and what Polku works out in the background meanwhile."
hero:
  shot: "gravel-surface.webp"
  alt: "A gravel route on Polku’s map with its elevation profile, tarmac and gravel in different colours."
steps:
  heading: "How to plan a route"
  lede: "Open the map beside this page and try each step as you read. The pictures are from a phone, but the buttons are the same on a computer."
  items:
    - shot: "plan-sport.webp"
      phone: true
      alt: "The sport menu in Polku on a phone: on foot, by bike and on the water."
      name: "Choose your sport"
      line: "Press **Choose a sport** and say how you’re moving. The sport decides which ways the route may use, what the map shows and how long the trip takes."
      items:
        - "The map switches to the layers that suit the sport, such as trail difficulty for mountain biking"
        - "You can change your own speed at the foot of the same menu"
        - "A route can change sport on the way, for example when you cycle to a trailhead and hike from there"
    - shot: "phone-planner.webp"
      phone: true
      alt: "The points of a route on Polku’s map on a phone."
      name: "Tap where you start and where you’re going"
      line: "Press **Draw route** and tap the map where you set off. The next tap is your destination, and Polku finds a way between them that suits your sport. Add as many points as you like, or search for a place by name."
      items:
        - "**Follow paths** keeps to paths and roads. It’s on from the start."
        - "**Trace** is for when you know exactly which trail you want. Draw along it with a finger and the route follows your line."
        - "**Freehand** draws a straight line for when you’re leaving the trail"
        - "**Undo** takes back your last change, so you can try anything"
    - shot: "plan-style.webp"
      phone: true
      alt: "Choosing a route style in Polku on a phone."
      name: "Say what kind of route you like"
      line: "Open **Route style** and choose what the route should favour. It’s worked out again right away, and Polku tells you how the distance, the climbing and the share of trails changed."
      items:
        - "Each sport has styles of its own, such as **Flowy trails**, **Gravel grinder** or **Easy paths**"
        - "**Fine-tune** covers climbs, busy roads, ferries, faint trails and more"
        - "One stretch can have a style of its own: tap the route and press **Edit**"
    - shot: "plan-ways.webp"
      phone: true
      alt: "Alternatives A and B for one stretch of a route on Polku’s map on a phone."
      name: "See whether another way is better"
      line: "Tap the part of the route you’re unsure about and choose **Alternatives**. Polku draws up to two other ways on the map and shows how the distance, time, climbing and share of trails differ."
      items:
        - "You can also take hold of the route and drag it through the trail you want"
        - "**Avoid** goes round a spot, and you can draw an area to keep out of"
        - "**Back to start** adds the way home, and **Reverse** turns the route round"
    - shot: "plan-done.webp"
      phone: true
      alt: "A finished route’s card in Polku on a phone: distance, time, climb, a warning, the weather and the elevation profile."
      name: "Press Done and look the route over"
      line: "**Done** puts the whole route on one card: the distance, the time and the climb, the weather for when you’ll be at each point, and the elevation profile."
      items:
        - "Slide a finger along the profile and the same spot shows on the map"
        - "**Colour by** changes what the profile’s colours mean: gradient, surface, difficulty, width or even the wind"
        - "**Along the way** lists the drinking water, shops, shelters and toilets you’ll pass"
        - "**Fly** shows the route from the air on the 3D map"
    - shot: "alerts.webp"
      alt: "A route’s alerts on Polku’s map: a list of what’s on the way, each marked on the route."
      name: "Go through the alerts"
      line: "Polku checks the finished route for you. **Alerts** says what’s waiting on the way, where it is and what time you’ll be there."
      items:
        - "Closed ways, locked gates, fallen trees, fords, steep stretches, road works and official warnings are all there"
        - "**Avoid it** plans a way round"
        - "**What Polku looked at** lists everything that was checked, and what there was no information about"
    - name: "Save it, share it and go"
      line: "**Save** keeps the route in your own routes on this device, with no account. **Share** makes a link that opens the same route for a friend, who can change it too. **Watch** takes it to your watch or bike computer."
      items:
        - "**Offline** saves the map, the terrain and the routing data round the route"
        - "**Go** follows you along the route"
        - "You can both save and import GPX files"
guides: ["/guides/route-generator", "/guides/route-weather", "/guides/offline-maps"]
end: "Plan your first route"
---

## What happens when you add a point?
Polku doesn’t look for the shortest way between two points. The router goes through the network of paths and roads and gives every stretch a cost, depending on how well it suits your sport and your route style. A forest trail is cheap for a mountain bike and expensive for a road bike. Climbs, surface, width, difficulty and traffic all affect the cost, and the route is the combination that costs least in the end.

Cycling, running and hiking use the same network with different rules, so the same start and destination can give you several quite different routes. On the water there are no roads to follow. There Polku divides the water into small squares and finds a way between the islands, rocks, shallows and fairways.

## Why does the route follow your finger?
When you plan somewhere, your device downloads that area’s routing data and works the route out itself. That’s why the line keeps up as you drag it, without asking a server about every change. Until the data has arrived, Polku’s own server works the route out. You can also save the routing data in advance and plan new routes without a signal. [Read how the routing got so fast](/en/routing/).

## How does Polku know how long it takes?
The time is worked out stretch by stretch from the gradient, the surface, the difficulty and your own speed. Wind and snow count too. Once you’ve added your Strava or Garmin history, a finished route also has **Your own times**, which compares Polku’s estimate with how fast you’ve really been on the same trails.
