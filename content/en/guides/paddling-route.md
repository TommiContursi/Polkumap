---
title: "Planning a paddling route – Poju’s guide | Polku"
description: "How to plan a paddle with Polku, step by step: a route over the water, the shipping lanes it crosses, the best time to leave and the wind on the way back."
translationKey: "guide-paddle"
layout: "guide"
open: "/?sport=paddle#13/60.155/24.97"
kind: "Paddling"
h1: "Plan a paddling route"
lede: "Polku draws the route over the water, takes you straight across the shipping lanes and finds you the hours when the wind is at its kindest."
hero:
  shot: "vesi-hero.webp"
  alt: "A paddling route from Kaivopuisto to Suomenlinna on Polku’s map, straight across the fairway between the islands."
steps:
  heading: "Four steps"
  lede: "Open the map beside this page and do them as you read. It takes a couple of minutes."
  items:
    - shot: "vesi-kartta.webp"
      name: "Draw the route from the shore"
      line: "Choose **Paddle** and press **Draw route**. Tap the shore where you start, then the place you’re going to. The route goes round land, reeds, rocks and shallows, and carries round dams and rapids."
      items:
        - "Your craft is in the sport’s menu: sea kayak, canoe or SUP"
        - "Drag the line anywhere, and it finds a new way"
        - "Press **Done** when the route is the way you want it"
      pins:
        - [30.8, 44.7, "The route starts here. Before you go, make sure you can get on the water from the shore."]
        - [55.3, 47, "The sea marks are from the Finnish Transport Infrastructure Agency. Tap one on the map to see what it is."]
    - shot: "vesi-heads-up.webp"
      name: "See what you’ll cross"
      line: "Press **Alerts** on the route’s card. When the route has to cross a shipping lane, Polku takes it straight over and tells you where. When to go is up to you: watch the traffic and give way."
      items:
        - "Every alert is marked on the route too"
        - "Tap one to see where it is and what to do about it"
        - "**What Polku looked at** lists everything that was checked"
      pins:
        - [81.5, 76.7, "The route crosses the Särkkä fairway at {paddle_fairway_km} km. Cross quickly and straight."]
    - shot: "vesi-saa.webp"
      name: "Choose when to leave"
      line: "Press **Departure**, then **Best time to leave**. Each bar is a time to go, and the shorter it is, the better your trip. Tap one to leave then."
      items:
        - "**Arrive by…** works it out the other way round, from when you want to be there"
        - "The wind on the way, and how much of it is against you"
        - "The hours when the waves are small on the crossing"
      pins:
        - [53.6, 62.5, "The wind along the route, for the time you’re at each part of it."]
    - shot: "saa-kartta.webp"
      name: "Watch the wind and the rain move"
      line: "Press **Weather** and drag the timeline up to {timeline_h} hours ahead. **Your trip** shows where you’ll be at each hour."
      items:
        - "The Finnish Meteorological Institute’s rain radar"
        - "Waves and currents moving on the water as forecast"
        - "Turn on **Places** and tap one for its own forecast"
      pins:
before:
  heading: "And the way back?"
  lede: "A tailwind on the way out is often a headwind home. Press **Back to start** to see the wind for the whole trip. Before you go, check the Finnish Meteorological Institute’s wind warnings, and tell someone your route and when you’ll be back."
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
      state: "waiting"
      say: "Shipping lane ahead. Look both ways before you cross."
      read:
        - ["Alerts", "{paddle_checks}"]
        - ["Fairway", "km {paddle_fairway_km}"]
        - ["Time", "{paddle_min} min"]
    - step: "askel-3"
      state: "failed"
      say: "Phew, wind {paddle_wind_ms} m/s and gusts of {paddle_gusts_ms}, and {paddle_headwind_pct}% of the way against you. Let’s find a better hour."
      read:
        - ["Wind", "{paddle_wind_ms} m/s S"]
        - ["Gusts", "{paddle_gusts_ms} m/s"]
        - ["Headwind", "{paddle_headwind_pct}%"]
    - step: "askel-4"
      state: "review"
      say: "The rain and the wind move on the map hour by hour. Go when they’re on your side."
      read:
        - ["Timeline", "{timeline_h} h"]
        - ["Radar", "FMI"]
        - ["Step", "{timeline_step_h} h"]
    - step: "lahto"
      state: "jumping"
      say: "Tell someone your route and when you’ll be back. Then off you go. Have a good trip!"
      read:
        - ["Route", "tell someone"]
        - ["Back by", "agree"]
        - ["Warnings", "check"]
---
