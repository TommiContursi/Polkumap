---
title: "How to plan a paddling route and check wind and waves | Polku"
description: "How to plan a paddle with Polku, step by step: a route over the water, the shipping lanes it crosses, the best time to leave and the wind on the way back."
translationKey: "guide-paddle"
layout: "guide"
open: "/?sport=paddle#13/60.155/24.97"
kind: "Paddling"
h1: "Plan a paddling route"
short: "A route over the water, fairway crossings, waves and the calmest hour to leave."
scene: "paddle"
lede: "Which side of the island will be sheltered on the way back? Plan a kayak, canoe or paddleboard trip off Helsinki and see what happens when you change the route or set off a little later."
hero:
  shot: "water.webp"
  alt: "A paddling route from Kaivopuisto to Suomenlinna on Polku’s map, straight across the fairway between the islands."
steps:
  heading: "Plan your paddle"
  lede: "Follow the Helsinki example or start from your own launch point."
  items:
    - shot: "vesi-kartta.webp"
      name: "Draw the route from the shore"
      line: "Choose **Sea kayak**, **Canoe** or **SUP** from the sports menu and tap **Draw route**. Tap the water just off your launch point, then your destination. Polku takes mapped rocks and shallows into account and looks for portages around dams and rapids."
      items:
        - "If you hit a place’s icon, its card opens: press **Start a route here** or **Add to my route** on it"
        - "Try dragging the route to the other side of an island"
        - "When the route is the way you want it, press the yellow **Done** button"
      pins:
        - [6.9, 16.7, "The route starts here. Before you go, make sure you can get on the water from the shore."]
        - [66.7, 37.8, "The sea marks are from the Finnish Transport Infrastructure Agency. Tap one on the map to see what it is."]
    - shot: "depths.webp"
      name: "Choose the kind of water you like"
      line: "Open **Route style** and choose **Near the shore** or **No carries**, for example. **Fine-tune** has separate choices for wind, fairways, rocks, rapids and carries, and the route is worked out again as soon as you change one."
      items:
        - "Turn on **Depth areas** in Layers to see where the water is shallow"
        - "**Keep sheltered** favours stretches where the waves are forecast to be smaller"
        - "Polku keeps a SUP or a canoe to calmer water than a sea kayak"
    - shot: "vesi-heads-up.webp"
      card: true
      name: "Check shipping lane crossings"
      line: "Open **Alerts** on the route card and tap a crossing to find it on the map. Check the traffic on the water before you cross."
      items:
        - "Every alert is marked on the route too"
        - "Tap one to see where it is and what to do about it"
        - "**What Polku looked at** lists everything that was checked"
      pins:
        - [79.5, 88, "The route crosses the Särkkä fairway at {paddle_fairway_km} km. Cross quickly and straight."]
    - shot: "vesi-saa.webp"
      card: true
      name: "Choose when to leave"
      line: "Tap **Leave now** on the route card and scroll through the departure times. Watch the wind and waves at the crossing. Each bar represents a departure hour. Taller bars mean more favourable conditions."
      items:
        - "Press a day to go to its best time to leave"
        - "You can also set when you want to be there, and Polku works out when to leave"
        - "A red bar is an hour Polku advises against, for example because of thunder or waves that are too high"
      pins:
        - [84, 80, "At eight in the evening the wind has dropped and the waves are small, so the bar is at its tallest."]
    - shot: "saa-kartta.webp"
      name: "Watch the wind and the rain move"
      line: "Press **Weather** and drag the timeline up to {timeline_h} hours ahead. **Your trip** shows where you’ll be at each hour."
      items:
        - "The rain radar comes from the Finnish Meteorological Institute"
        - "Waves and currents move on the water as forecast"
        - "Zoom out, turn on **Places** and tap a town for its own forecast"
      pins:
    - name: "Make it a round trip"
      line: "Tap **Back to start** to include the return leg. To explore other ways round the islands, tap **Suggest routes** and choose a launch point and a distance."
      items:
        - "You can ask for routes in a particular direction, for instance along a sheltered shore"
        - "On a longer trip you can add breaks and nights, and the weather is worked out for what comes after them too"
    - name: "Save the map before you go"
      line: "Tap **Offline** on the finished route and save the surrounding area. Preview the map before you leave to check which details you’ll have without a signal."
      items:
        - "**Watch** sends the route to your watch as well, for when the phone is in a dry bag"
before:
  heading: "And the way back?"
  lede: "On a phone, **Back to start** is under **More**. Check **Alerts** before you leave and tell someone where you’re going and when you expect to be back."
guides: ["/guides/route-weather", "/guides/offline-maps", "/guides/route-generator"]
end: "Plan your next paddling trip"
device:
  label: "Poju, your guide"
  name: "POJU · FIELD GUIDE"
  hide: "Hide"
  show: "Show Poju"
  steps:
    - step: "alku"
      state: "waving"
      say: "Hi, I’m Poju! Let’s plan a paddle together, from the shore to the wind on the way home."
      read:
        - ["Sport", "Paddle"]
        - ["Place", "Helsinki"]
        - ["Route", "{paddle_km} km"]
    - step: "askel-1"
      state: "review"
      say: "Start from the shore. The route goes round the reeds, rocks and shallows Polku knows."
      read:
        - ["Next leg", "Over water"]
        - ["Length", "{paddle_km} km"]
        - ["Carry", "{paddle_carry_m} m"]
    - step: "askel-2"
      state: "review"
      say: "On this map darker water is shallower. Pick a style and the route stays where you’re comfortable."
      read:
        - ["Style", "Balanced"]
        - ["Carries", "{paddle_carry_m} m"]
    - step: "askel-3"
      state: "waiting"
      say: "Shipping lane ahead. Look both ways before you cross."
      read:
        - ["Alerts", "{paddle_checks}"]
        - ["Fairway", "km {paddle_fairway_km}"]
        - ["Time", "{paddle_min} min"]
    - step: "askel-4"
      state: "failed"
      say: "Oof, the wind’s {paddle_wind_ms} m/s with gusts of {paddle_gusts_ms}, and it’s a headwind for {paddle_headwind_pct}% of the way. Let’s find a better hour."
      read:
        - ["Wind", "{paddle_wind_ms} m/s S"]
        - ["Gusts", "{paddle_gusts_ms} m/s"]
        - ["Headwind", "{paddle_headwind_pct}%"]
    - step: "askel-5"
      state: "review"
      say: "The rain and the wind move on the map as you drag the timeline. Go when they’re on your side."
      read:
        - ["Timeline", "{timeline_h} h"]
        - ["Radar", "FMI"]
        - ["Step", "{timeline_step_h} h"]
    - step: "askel-6"
      state: "waiting"
      say: "The way out is often easy. Let’s see what the way home looks like."
      read:
        - ["Return", "same shore"]
    - step: "askel-7"
      state: "review"
      say: "Save the map at home and you can open it out on the island too."
      read:
        - ["Offline", "saved"]
    - step: "lahto"
      state: "jumping"
      say: "Tell someone your route and when you’ll be back. Then off you go. Have a good trip!"
      read:
        - ["Route", "tell someone"]
        - ["Back by", "agree"]
        - ["Warnings", "check"]
---

## Where does the route cross the fairway?
The paddle from Kaivopuisto to Suomenlinna in Helsinki is just {paddle_km} km. Polku estimates {paddle_min} minutes on the water. Only {paddle_fairway_km} km from the start, the route crosses the Särkkä fairway. That’s quite a bit to check on such a short trip.

Open **Alerts** and tap the crossing. Zoom in until you can see where the fairway comes from and where it goes. Ship symbols use AIS position reports broadcast by vessels. Some boats don’t transmit them and positions can be out of date. Check the traffic on the water.

## How do I read the wind forecast for my paddle?
The weather card shows wind of {paddle_wind_ms} m/s with gusts of {paddle_gusts_ms} m/s. A gust is a brief increase in wind speed. Look a little further down for the figure that puts the forecast in context. On the way out you’d be **paddling into the wind for {paddle_headwind_pct}% of the route**.

Change the departure time and check the same crossing again. Look at the waves too. An island can shelter the launch site while the wind has a long stretch of open water to build waves on the far side. [How Polku estimates waves on lakes and at sea](/en/paddling-map/#manual).

## What if I stop on the island?
Tap the waypoint where you land and add a break. If you’re going for a walk, change sport on the same card. Switch back to paddling when you reach the kayak again. The forecast for the return crossing now accounts for the time you spent ashore.

An [offline map](/en/guides/offline-maps/) lets you change your route if plans change. Updated forecasts and vessel positions need a connection.

## Print your paddling route

Mark both ends of a portage and note which bank to land on. [Print your paddling route](/en/guides/print-a-map/) and check the preview for alternative landing spots. Live ship positions and weather stay off the printed map.
