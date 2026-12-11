---
# A test page: the English guide with a Swedish title, to check the languages pair up.
title: "Planera en paddlingsrutt – Pojus guide | Polku"
description: "Så planerar du en paddlingsrutt med Polku."
translationKey: "guide-paddle"
layout: "guide"
open: "/?sport=paddle#13/60.155/24.97"
kind: "Paddling"
h1: "Planera en paddlingsrutt"
lede: "Polku draws the route over the water, crosses fairways straight and tells you the wind waiting for you just when you’re out on the water."
hero:
  shot: "vesi-hero.webp"
  alt: "A paddling route from Kaivopuisto to Suomenlinna on Polku’s map."
steps:
  heading: "Four steps"
  lede: "The route, what it crosses, the wind and the weather. A plan for the way back to finish."
  items:
    - shot: "vesi-kartta.webp"
      name: "Start from the shore, and the route goes over the water"
      line: "Choose Paddle and put the first point on the shore. The route goes round reeds, stones and shallows, and carries round dams and rapids."
      items:
        - "Depths are a help, not an official chart"
        - "The Finnish Transport Infrastructure Agency’s seamarks, tap for more"
        - "Kayak, canoe and SUP, each with its own choices"
      pins:
        - [4.5, 18, "The route starts here. Before you go, make sure you can get on the water from the shore."]
        - [30, 84, "Depth figures and contours help, but they aren’t an official chart."]
        - [46.4, 23, "The seamarks are the Finnish Transport Infrastructure Agency’s. Tap one on the map to see what it is."]
    - shot: "vesi-heads-up.webp"
      name: "See what the route crosses"
      line: "When the route has to cross a shipping lane, Polku takes it straight across and says where the crossing is. The map cannot tell you when to cross: check traffic and the applicable rules."
      items:
        - "Distance, time and the length of carries"
        - "A stretch along paths, straight or over the water"
        - "Check names the crossing and how to make it"
      pins:
        - [16, 26.5, "1.41 km, 19 min and 0 m of carrying. A carry is the way the kayak goes over land."]
        - [71.4, 27.5, "Over water draws a stretch over the water. Follow paths follows the paths, Straight line draws a straight one."]
        - [49, 54, "The route crosses the Särkkä fairway at 0.6 km. Cross quickly and straight."]
    - shot: "vesi-saa.webp"
      name: "See the wind for the whole trip, the way back too"
      line: "The weather is for the time you reach each part of the route. A tailwind on the way out often means a headwind back."
      items:
        - "The time you leave on an hour strip"
        - "The conditions in words"
        - "How much of the trip is into the wind"
        - "Best time to leave finds the hours you cross open water in small waves"
      pins:
        - [36.7, 24.8, "The hour strip is when you leave. Drag it and the weather is worked out again for the whole route."]
        - [43.5, 75.7, "The conditions in words: in this wind the route suits experienced paddlers."]
        - [47.5, 95, "A headwind for 93 % of the way. The way back can be another story."]
    - shot: "saa-kartta.webp"
      name: "See the rain and wind on the map"
      line: "The map’s timeline shows moving wind, rain and temperature {timeline_h} hours ahead."
      items:
        - "The Finnish Meteorological Institute’s rain radar in Finland"
        - "With a time to leave, the timeline jumps to your trip’s day"
        - "Waves are an estimate from the wind, not a wave forecast"
      pins:
before:
  heading: "Is the way back clear?"
  lede: "Check the Finnish Meteorological Institute’s wind warnings, and tell someone your route and when you expect to be back."
  note: "Polku doesn’t know currents, private shores or every stone, and depths are known for only some lakes. Use official charts and keep a lookout."
device:
  label: "Poju, your guide"
  name: "POJU · FIELD GUIDE"
  hide: "Hide"
  show: "Show Poju"
  steps:
    - step: "alku"
      state: "waving"
      say: "Hi, I’m Poju! Let’s go through how to plan a paddling route in Polku."
      read:
        - ["Sport", "Paddle"]
        - ["Place", "Helsinki"]
        - ["Route", "1.41 km"]
    - step: "askel-1"
      state: "review"
      say: "Let’s start from the shore. A route drawn over the water goes round the reeds, stones and shallows Polku knows."
      read:
        - ["Mode", "Over water"]
        - ["Deepest", "14.5 m"]
        - ["Marks", "FTIA"]
    - step: "askel-2"
      state: "waiting"
      say: "Fairway ahead. Check traffic before deciding whether to cross."
      read:
        - ["Check", "1"]
        - ["Fairway", "km 0.6"]
        - ["Carry", "0 m"]
    - step: "askel-3"
      state: "failed"
      say: "Phew, wind 9.6 m/s and gusts of 13.5. A headwind for 93 % of the way: this one is for the experienced."
      read:
        - ["Wind", "9.6 m/s S"]
        - ["Gusts", "13.5 m/s"]
        - ["Headwind", "93 %"]
    - step: "askel-4"
      state: "review"
      say: "The rain radar and the wind move on the map hour by hour. Leave when the weather is on your side."
      read:
        - ["Timeline", "48 h"]
        - ["Radar", "FMI"]
        - ["Step", "1 h"]
    - step: "lahto"
      state: "jumping"
      say: "Tell someone your route and when you’ll be back. Check the wind warnings once more. Have a good trip!"
      read:
        - ["Route", "tell someone"]
        - ["Back by", "agree"]
        - ["Warnings", "check"]
---
