---
title: "Routing that keeps up with your finger | Polku"
description: "Drag a waypoint on Polku’s map and the route follows in milliseconds: Polku prepares the area’s map on your device. Try it against BRouter, with recorded drags."
translationKey: "routing"
layout: "routing"
kind: "Routing"
h1: "The route is ready before you lift your finger"
lede: "Polku works out routes on your device. It prepares the area’s map once, in the background, and from then on a dragged waypoint’s route follows in milliseconds."
open: "/?v=1&r=otrnJ%7B%7D%7EvC_jA_Xc%5B%7B_B&m=aa&a=mtb"
bench:
  where: "Where the drags were recorded"
  pad: "Drag the point, tap where it should go, or move it with the arrow keys. Two lines follow it, each drawn when its engine drew its line in a recorded drag."
  hint: "Drag the point. Which line keeps up?"
  done: "Lines drawn: Polku {new}, BRouter {old}."
  places:
    - id: "hki"
      name: "Helsinki"
      old: "{drag_hki_old_lo}–{drag_hki_old_hi} ms"
      new: "{drag_hki_new_lo}–{drag_hki_new_hi} ms"
      times: "{drag_hki_times_lo}–{drag_hki_times_hi}× faster"
      linesNew: "{drag_hki_lines_new} / {drag_spots}"
      linesOld: "{drag_hki_lines_old} / {drag_spots}"
    - id: "jkl"
      name: "Jyväskylä"
      old: "{drag_jkl_old_lo}–{drag_jkl_old_hi} ms"
      new: "{drag_jkl_new_lo}–{drag_jkl_new_hi} ms"
      times: "{drag_jkl_times_lo}–{drag_jkl_times_hi}× faster"
      linesNew: "{drag_jkl_lines_new} / {drag_spots}"
      linesOld: "{drag_jkl_lines_old} / {drag_spots}"
speed:
  heading: "The route keeps up with your finger"
  lede: "Measured against BRouter, which works out Polku’s routes where the map isn’t prepared yet: the same machine, the same data, the same drag."
  strips: "The recorded drags, one for each engine in each place: {drag_spots} moves of a waypoint, {drag_per_second} a second. Each square is a move, and a filled one got its line onto the map."
  note: "The test above replays these drags: each line is drawn when its engine drew its line in the recording, to where your point was at that moment. No route is worked out in your browser."
  stats:
    - label: "loops tried for a round trip"
      figure: "{loops_tried_lo}–{loops_tried_hi}"
      sub: "the best three shown in {loops_on_lo}–{loops_on_hi} s, in Jyväskylä · {loops_off_lo}–{loops_off_hi} s without the prepared map"
    - label: "routes exactly as good as BRouter’s"
      figure: "{compare_legs}<small> / {compare_legs}</small>"
      sub: "{compare_same_line} on BRouter’s own line, the rest on another line that costs the same"
    - label: "Helsinki’s map prepared"
      figure: "{prepare_hki_lo}–{prepare_hki_hi}<small> s</small>"
      sub: "once, in the background · Jyväskylä’s in {prepare_jkl_lo}–{prepare_jkl_hi} s"
  foot: "Measured on 2026-12-10 with Polku’s own measuring tools: Polku’s code of that day in headless Chrome on the development Mac, mountain biking, with Finland’s routing data. The routes’ costs were compared round Tampere."
how:
  heading: "How it works"
  lede: "The first two steps happen once for an area, the third every time you move a waypoint."
  cards:
    - name: "Routing data on your device"
      items: ["Downloaded where you plan, in parts of 1° by 1°", "From Polku’s own copy, updated weekly", "Routes worked out on your device, with no connection too"]
    - name: "The map is prepared"
      items: ["In the background, the first time a route comes to the area", "Kept on your device, so it’s ready the next time", "BRouter goes on working out routes meanwhile"]
    - name: "A route in milliseconds"
      items: ["A dragged waypoint’s line comes from the prepared map", "A round trip tries hundreds of loops and shows the best three", "BRouter checks each route you keep, and takes its place if its own costs less"]
where:
  heading: "Where routes are worked out"
  lede: "Polku tries these in this order. When a route comes from the fallback, Check says so."
  items:
    - "On your device, where the area’s routing data is: from the prepared map or with BRouter"
    - "On Polku’s own BRouter server, anywhere in the world, for the first route in a new area and wherever the data isn’t on your device"
    - "On the public BRouter when Polku’s server can’t answer"
    - "Valhalla as a fallback when BRouter pauses, stops answering or finds no path"
end: "Drag a route on the real map"
---
