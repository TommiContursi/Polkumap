---
title: "Route generator: round trips from anywhere | Polku"
description: "Give Polku a start, a distance and a sport and it suggests three different loops. See step by step how to compare and change them, and how they’re made."
translationKey: "guide-loops"
layout: "guide"
open: "/?sport=mtb#12.4/61.512/23.83"
kind: "Guide"
h1: "How to use the route generator"
short: "Give a start and a distance, compare three suggestions and make one your own."
lede: "When you want to go out but don’t know where, let Polku suggest something. In this guide you’ll ask for three loops, compare them and pull the best one into the shape you want. At the end you’ll see what happens in the background."
hero:
  shot: "roundtrip.webp"
  alt: "Three loops from the same start on Polku’s map, with their details beside them."
steps:
  heading: "How to get route suggestions"
  lede: "The example is a mountain bike ride from Tampere in Finland. The steps are the same for every sport, anywhere in the world."
  items:
    - shot: "loops-choices.webp"
      phone: true
      alt: "The choices for suggested routes in Polku on a phone: start, sport, round trip, distance and direction."
      name: "Say what kind of loop you want"
      line: "Press **Suggest routes**. The start is the middle of the map or where you are, and you can move it by tapping the map. Then choose the sport and how far you’d like to go."
      items:
        - "**Distance** or **Time**: ask for twenty kilometres, or for two hours"
        - "**Round trip** comes back to the start, **One way** takes you somewhere else"
        - "Pick a direction from the rose, or go **Into the wind first** and have it behind you on the way home"
        - "**Through a place** takes the loop past a viewpoint or a café you’ve chosen"
        - "**Style and ground** says whether you’d like paths, dirt roads or asphalt"
    - shot: "loops-three.webp"
      phone: true
      alt: "Three suggested loops as a list and on the map in Polku on a phone."
      name: "Press Suggest 3 routes"
      line: "In a moment there are three loops on the map: A, B and C. Each one shows its shape, distance, time, climb, difficulty and a small elevation profile. The name gives the reason to choose it, such as **Most on paths**."
      items:
        - "Press a loop in the list or on the map to bring it forward"
        - "A warning triangle means there’s something to know on the way"
        - "**More routes** finds three new ones. The pin keeps your favourite on the map meanwhile."
    - shot: "loops-compare.webp"
      phone: true
      alt: "Three loops compared in Polku on a phone: their profiles side by side and the hardest trails."
      name: "Compare them side by side"
      line: "**Compare** puts the profiles beside each other on the same scale. Choose at the top what to compare: the hardest trail, how much trail there is, forest, shoreline or quiet roads."
      items:
        - "The map shows where on each loop it is"
        - "**Everything** lists the differences in rows"
    - shot: "loops-look.webp"
      phone: true
      alt: "One suggested loop opened in Polku on a phone: its profile, hardest climb and the time you’re back."
      name: "Open the best one"
      line: "**Look at A** opens the whole loop. You’ll see its hardest climb, the ground, its parts in order and what time you’d be back. Press a part and it shows on the map."
    - name: "Pull it into your own shape"
      line: "Take hold of the loop’s letter on the map and pull it to the trail or the lake you want to include. The loop finds a new way, and the label by your finger says how long it has become."
      items:
        - "You can also tap the map beside the loop and choose **A through here**"
        - "**Undo** takes back your changes one at a time"
        - "The other loops stay as they were, so you can still compare"
    - name: "Use it"
      line: "**Use A** makes the loop your own route. You can save it and change it, and it has the weather, the alerts and an offline map like any other route. **Suggestions** takes you back to the others if you change your mind."
guides: ["/guides/new-trails", "/guides/plan-a-route", "/guides/route-weather"]
end: "Where to today?"
---

## How does the route generator come up with loops?
Polku starts from what’s there. Your device reads the paths and roads round the start and tries out hundreds or thousands of loops made from them.

Most are dropped straight away. A loop has to be about as long as you asked, without needless dead ends and without going along the same road twice. Those that are left are scored for your sport: trails count most for trail running and mountain biking, unpaved roads for a gravel bike and good tarmac for a road bike. Finally Polku picks three that go to different places, because three loops that are almost the same wouldn’t give you much to choose from.

All of this usually happens on your own device. If it can’t, Polku’s server does the work. Download the routing data in advance and you can ask for new loops without a signal too.

## What if there’s no good loop?
Sometimes there are too few roads round the start, or there’s a lake in the way. Polku then gives you the loop that comes closest to what you asked for, and says so. Try moving the start, changing the direction or allowing a little more distance.

## What if I only know how much time I have?
Choose **Time** instead of a distance. Another way is **How far can I go?**, which lights up every path and road you can reach and still get back from in time. Tap one for a route there, or ask for a loop that goes through it.

![How far can I go: Polku’s map with the paths lit that a trail runner can reach and return from in two hours.](reach.webp)
