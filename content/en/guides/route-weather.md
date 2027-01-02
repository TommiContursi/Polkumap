---
title: "Weather along a route and the best time to leave | Polku"
description: "Check the forecast along your route. Compare start times, see where you might hit rain and find out whether reversing the route saves you a headwind."
translationKey: "guide-weather"
layout: "guide"
open: "/?v=1&r=gklvJoigpCix%40qpBnFm%7CB&m=aa&a=mtb"
kind: "Route weather"
h1: "When should I set off?"
short: "See where you’d meet the rain if you left an hour earlier."
lede: "There’s rain in the forecast at home this afternoon. By then you’ll be on the far side of the lake. Polku checks the forecast for when you’ll reach each part of your route. Try leaving an hour earlier or going the other way round."
hero:
  shot: "mtb-weather.webp"
  alt: "Weather along a route on Polku’s map: clouds, wind and a shower over the ride’s hills, with the temperatures below."
steps:
  heading: "How to choose when to leave"
  lede: "Use your own route or open one of the examples below on the map."
  items:
    - shot: "plan-done.webp"
      phone: true
      alt: "A finished route’s card in Polku on a phone: departure, weather and arrival."
      name: "Check your departure time"
      line: "The route card shows when you’ll arrive if you set off now. Tap **Leave now** to change the time."
      items:
        - "Choose **Leave at** if you already have a start time in mind"
        - "**Arrive by** works out when to leave to catch a train or be home for dinner"
        - "**Best time to leave** finds a good hour for you"
    - shot: "route-weather.webp"
      phone: true
      alt: "The weather card of a route in Polku on a phone: tailwind, crosswind and headwind over the elevation profile."
      name: "See where you might hit rain"
      line: "The weather card draws the sky, the rain and the wind over your route’s elevation profile. Slide a finger across the picture and the map shows where you’ll be at that moment."
      items:
        - "The wind is given for the way you’re heading: headwind, crosswind or tailwind"
        - "At the top is whatever matters most that day, such as thunder, gusts or the dark"
        - "**Hour by hour** has the same as a table"
    - shot: "trip-day-phone.webp"
      phone: true
      alt: "When to leave in Polku on a phone: the weather over the route and the day’s hours as bars."
      name: "Compare departure times"
      line: "Open **When to leave** and slide the timeline sideways. Watch where rain, wind and darkness fall along your route as you change the start time. Each bar represents a possible departure hour. Taller bars mean better conditions for your trip."
      items:
        - "The green bar is the best start of the day"
        - "A red one is an hour Polku advises against, because of thunder or waves that are too high, for example"
        - "The days are side by side, so you see at once whether it’s worth waiting for tomorrow"
    - name: "Say what matters most to you"
      line: "Choose **Dry**, **Daylight**, **Tailwind** or **Cool**. Polku remembers your preference for each sport, so you can look for a cooler time to run and a tailwind on the bike."
    - name: "Try it the other way round"
      line: "Tap **Reverse** and compare the travel times. A long stretch into a headwind on the way home might be reason enough to ride the other way round."
    - shot: "weather.webp"
      alt: "The weather map in Polku: rain radar, wind and the timeline."
      name: "Watch the rain move on the map"
      line: "**Weather on the map** shows the rain, the clouds and the wind in motion. Drag the timeline and a marker on the route shows where you’ll be at that hour."
guides: ["/guides/plan-a-route", "/guides/offline-maps", "/guides/paddling-route"]
end: "See when it’s worth leaving"
---

## Rain radar and arrival times

Open the [weather map](/en/guides/weather-map/) to see which way the rain is moving. Compare the times on the lines ahead of the rain with the time you expect to reach the same stretch of your route.

## What if I set off an hour later?
Move the start time of this mountain bike ride in Koli, Finland. Keep an eye on one hill and watch the sky above it. The shower might catch you on the climb, on the descent or be long gone by the time you get there.

{{< demo "leave" >}}

The Koli example uses simulated weather. Your own route on the map uses the current forecast. If you’re meeting someone at the finish, set an arrival deadline. If you can be flexible, open **When to leave** and try **Dry**.

## Why does leaving later change how long the trip takes?
The same stretch of road might have a tailwind in the morning and a headwind by the afternoon. Polku first estimates when you’ll reach each point, then checks the forecast for that place and time.

Once it knows the wind speed and direction, Polku updates your travel time. If you’re now due at the top of the hill a little later, it checks the forecast again for the new arrival time.

If you usually stop for coffee, you can see what that does to your arrival time too. [Import your activities](/en/guides/new-trails/) and Polku can estimate your finish time with your usual stops. It learns when you tend to set off and suggests a different time if conditions look much better then.

## How far ahead does the forecast go?
You can see the forecast up to {forecast_days} days ahead. For a longer trip, check again the evening before you go. You can check daylight and sunset for any date.

## Does route weather work abroad?
Yes. The weather map covers the world. In Finland, Sweden, Norway, Denmark and the Baltic states, Polku uses the Finnish Meteorological Institute’s regional forecast. Elsewhere, and when that forecast is unavailable, the data comes from Open-Meteo.

## Which weather warnings appear on my route?
Open **Alerts** to see where you could run into thunderstorms, strong gusts or darkness. Polku also checks official warnings in {warning_countries} countries. These are the US, Canada, Finland, Sweden, Norway, Germany, Austria, France and Ireland.

If a warning covers the far side of the lake, will it still be in force when you get there? Polku checks both the area and the timing against your route. An [offline map](/en/guides/offline-maps/) keeps the forecast you saved and shows when it was fetched. You’ll need a connection for an update.

## Move a stop to spend less time in the rain

If moving a stop on the first day would save you at least fifteen minutes of travelling in the rain, the weather card can suggest a different spot. It also tells you if you might need shelter during the stop. Tap the suggestion to move your stop or **Undo** to move it back. Stops at named places and stops with notes stay where you put them.

## Cover unlit sections in daylight

If only part of the route has lighting, **When to leave** shows the range of departure times that would let you cover the unlit stretches in daylight. Polku treats roads and paths with no lighting information as unlit.
