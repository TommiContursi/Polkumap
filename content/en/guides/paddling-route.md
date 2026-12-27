---
title: "Planning a paddling route with Poju | Polku"
description: "How to plan a paddle with Polku, step by step: a route over the water, the shipping lanes it crosses, the best time to leave and the wind on the way back."
translationKey: "guide-paddle"
layout: "guide"
open: "/?sport=paddle#13/60.155/24.97"
kind: "Paddling"
h1: "Plan a paddling route"
lede: "Plan a kayak, canoe or SUP trip on the map. Explore fairway crossings, wind, wave estimates and how changing your departure time affects the conditions along the route."
hero:
  shot: "water.webp"
  alt: "A paddling route from Kaivopuisto to Suomenlinna on Polku’s map, straight across the fairway between the islands."
steps:
  heading: "Four steps"
  lede: "Open the map beside this page and do them as you read. It takes a couple of minutes."
  items:
    - shot: "vesi-kartta.webp"
      name: "Draw the route from the shore"
      line: "Choose your craft in the sport’s menu, **Sea kayak**, **Canoe** or **SUP**, and press **Draw route**. Tap the water by the shore you leave from, then the place you’re going to. The route follows the water and finds portages around dams and rapids. It also takes mapped rocks and shallows into account where data is available."
      items:
        - "If you hit a place’s icon, its card opens: press **Start a route here** or **Add to my route** on it"
        - "Drag the line anywhere, and it finds a new way"
        - "When the route is the way you want it, press the yellow **Done** button"
      pins:
        - [6.9, 16.7, "The route starts here. Before you go, make sure you can get on the water from the shore."]
        - [66.7, 37.8, "The sea marks are from the Finnish Transport Infrastructure Agency. Tap one on the map to see what it is."]
    - shot: "vesi-heads-up.webp"
      card: true
      name: "See what you’ll cross"
      line: "Open the **alerts** on the route’s card. When the route has to cross a shipping lane, Polku takes it straight over and tells you where. When to go is up to you: watch the traffic and give way."
      items:
        - "Every alert is marked on the route too"
        - "Tap one to see where it is and what to do about it"
        - "**What Polku looked at** lists everything that was checked"
      pins:
        - [79.5, 88, "The route crosses the Särkkä fairway at {paddle_fairway_km} km. Cross quickly and straight."]
    - shot: "vesi-saa.webp"
      card: true
      name: "Choose when to leave"
      line: "Press **Leave now** on the route’s card, and the day opens under your route. Drag the day sideways, and the rain and the wind move along your route. Each bar below is an hour, and the taller it is, the better the time to leave."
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
before:
  heading: "And the way back?"
  lede: "A tailwind on the way out is often a headwind home. Press **Back to start** on the route’s card to see the wind for the whole trip. On a phone, it’s under **More**. Before you go, check **Alerts**, which also has the Finnish Meteorological Institute’s wind warnings, and tell someone your route and when you’ll be back."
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
      say: "Oof, the wind’s {paddle_wind_ms} m/s with gusts of {paddle_gusts_ms}, and it’s a headwind for {paddle_headwind_pct}% of the way. Let’s find a better hour."
      read:
        - ["Wind", "{paddle_wind_ms} m/s S"]
        - ["Gusts", "{paddle_gusts_ms} m/s"]
        - ["Headwind", "{paddle_headwind_pct}%"]
    - step: "askel-4"
      state: "review"
      say: "The rain and the wind move on the map as you drag the timeline. Go when they’re on your side."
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
