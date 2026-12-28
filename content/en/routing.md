---
title: "Route generator, alternative routes and offline routing | Polku"
description: "Plan a ride, hike or paddle. Compare alternative routes, use your Strava or Garmin history to find new trails and see how Polku calculates routes offline."
translationKey: "routing"
layout: "routing"
kind: "Routing"
h1: "How Polku chooses a route"
lede: "Sometimes I know exactly which trails I want to ride. More often I know how much time I have and what sort of riding I feel like doing. I usually let Polku suggest a few rides and drag the route onto any trails I particularly want to include."
contents: "On this page"
links:
  - {id: "loops-h", name: "Route generator"}
  - {id: "alternatives-h", name: "Alternative routes"}
  - {id: "been-h", name: "New trails from your ride history"}
  - {id: "reach-h", name: "How far can I go?"}
  - {id: "water-h", name: "Routing on water"}
  - {id: "speed-h", name: "Routing speed comparison"}
  - {id: "where-h", name: "Offline routing"}
open: "/?v=1&r=wzrnJof%60wCod%40fEw%7CAoK&m=aa&a=mtb"
bench:
  where: "Choose a test location"
  hint: "Play the comparison, or go through it move by move with the slider."
  done: "This is how many routes made it onto the map during the test: Polku {new}, BRouter on your device {old}, brouter.de {web}."
  play: "Play"
  pause: "Pause"
  again: "Replay"
  time: "Elapsed time in the test"
  timeH: "Median update time"
  countH: "Routes on the map"
  try: "Try this route in Polku"
  about:
    new: "Polku: on your device, on a map prepared ahead of time"
    old: "BRouter on your device, with nothing prepared"
    web: "BRouter’s public server: every route comes over the network"
  names:
    new: "Polku"
    old: "BRouter on-device"
    web: "brouter.de"
  note: "This recording shows a test run on 2026-12-10. The waypoint was moved {drag_per_second} times a second, and each route appears on the map at the moment it did in the measurement. The public server was asked for one route at a time, {drag_web_pause} seconds apart, and the replay shows them one after another."
  credit: "is BRouter’s public routing service."
  places:
    - id: "hki"
      name: "Helsinki"
      alt: "Mountain biking route in Helsinki’s Central Park between Pirkkola and Paloheinä"
      open: "/?v=1&r=wzrnJof%60wCod%40fEw%7CAoK&m=aa&a=mtb"
      new: "{drag_hki_new_lo}–{drag_hki_new_hi} ms"
      old: "{drag_hki_old_lo}–{drag_hki_old_hi} ms"
      web: "{drag_hki_web_med} ms"
      linesNew: "{drag_hki_lines_new} / {drag_spots}"
      linesOld: "{drag_hki_lines_old} / {drag_spots}"
      linesWeb: "{drag_hki_lines_web} / {drag_spots}"
    - id: "jkl"
      name: "Jyväskylä"
      alt: "Mountain biking route in the Laajavuori outdoor recreation area in Jyväskylä"
      open: "/?v=1&r=_r%7DzJ_ht%7BCg%5E_q%40g%5EgbC&m=aa&a=mtb"
      new: "{drag_jkl_new_lo}–{drag_jkl_new_hi} ms"
      old: "{drag_jkl_old_lo}–{drag_jkl_old_hi} ms"
      web: "{drag_jkl_web_med} ms"
      linesNew: "{drag_jkl_lines_new} / {drag_spots}"
      linesOld: "{drag_jkl_lines_old} / {drag_spots}"
      linesWeb: "{drag_jkl_lines_web} / {drag_spots}"
examples:
  - id: "loops"
    heading: "How the route generator picks three rides"
    text:
      - "If I've got an hour to go mountain biking, I'd like to spend as much of it on trails as possible. Especially if I'm somewhere I've never ridden before, I'd also quite like to see some different trails on the way back."
      - "Tap **Suggest routes** and choose a duration or distance. You can head in a particular direction, favour a surface or pick a spot you'd like to visit along the way. Polku can work out hundreds, sometimes thousands, of rides on your device. It looks at how long each ride would take, how much of it you'd spend on trails and how much ground you'd cover twice. You get to compare the three distinct rides that come closest to what you asked for."
      - "Try adding a few kilometres to a ride from Finale Ligure in Italy and see which trails you could fit in."
    guide: {page: "/guides/route-generator", label: "Generate your own route"}
  - id: "been"
    heading: "Find new trails with your Strava or Garmin history"
    text:
      - "How many trails close to home have you managed to miss over the years? Import your activities from Strava or Garmin as a single ZIP file to see where you've already been. Your activity history stays on your device."
      - "The part I find most interesting is being able to choose **New to me** and ask Polku to plan my next ride using as many of the trails I've missed as possible. You can see how much of each suggested ride would be new to you."
    guide: {page: "/guides/new-trails", label: "Import your activities"}
  - id: "reach"
    heading: "How far could you go and still get home in time?"
    text:
      - "A shelter might be just across the lake, but the trail to get there could take you halfway round it. And if you start your run with a long descent, you'll probably want to allow a little extra time for the climb home."
      - "Move the slider to see which roads and trails you could reach and get back from in the time you have. Polku accounts for your pace, the hills and the surface underfoot. The estimate excludes wind, stops and ferries. Tap a highlighted trail in Polku to plan a route there."
  - id: "water"
    heading: "Paddling routes for kayaks, canoes and SUPs"
    text:
      - "I built a separate routing engine for paddling and swimming. In a kayak I'd happily paddle a little further if it meant spending most of the trip sheltered from the wind. Try **Keep sheltered** in **Route style** and compare the route Polku suggests for a sea kayak with the one you'd get for a canoe or a SUP."
      - "On lakes and among islands, Polku estimates wave heights from the distance the wind can blow across open water and the wind forecast for the time you expect to make each crossing. Try leaving later or stopping for lunch on an island and see what that does to the forecast for the paddle home."
    guide: {page: "/guides/paddling-route", label: "Plan a paddling route"}
compare:
  heading: "Alternative routes for a whole ride or just one section"
  lede: "Sometimes the only thing I'd change about a ride is the stretch of busy road on the way home. You can compare entire rides or ask Polku for another way between two points and keep the rest of the ride as it is."
  steps:
    - name: "Compare three rides"
      shot: "loops-compare.webp"
      alt: "Elevation profiles of three rides on the same scale, with the distance at the hardest trail grade on each ride."
      text: "Tap **Compare** and choose **Hardest trail**. Two rides might have the same difficulty rating, but on one you might have to push your bike a few metres and on the other you'd be getting off every few minutes. Pin your favourite and tap **More routes** to compare it with new suggestions."
      page: "/guides/route-generator"
      label: "See the Tampere example"
    - name: "Replace one section"
      shot: "plan-ways.webp"
      alt: "Polku shows alternatives A and B between the same two waypoints."
      text: "Tap the route and choose **Alternatives** to see up to two other ways between the same points. Compare distance, time, climbing and the proportion on trails. You can go back to your original route, drag the line onto a trail yourself or draw around an area you want to avoid."
      page: "/guides/plan-a-route"
      label: "Edit a route"
what:
  heading: "Shallow water, shipping lanes and portages"
  text:
    - "When you ask for a paddling route that brings you back to your launch point, you can choose a distance and a direction. Of the routes close to the distance you asked for, Polku shows the one with the fewest shipping lane crossings first."
    - "You can stay close to shore and set your preferences for rocks, rapids and portages. Where suitable depth data is available, Polku can take your paddling route around shallow water. If there's a dam in the way, it can look for a path or a quiet road where you could carry your boat around it."
    - "Check conditions and traffic on the water before crossing a fairway. Polku is no substitute for an official nautical chart."
speed:
  heading: "How quickly the route follows your finger"
  lede: "I wanted to know how often the line on the map actually changes as I drag a point. I compared Polku with BRouter on the same Mac using the same data, and with the public BRouter server at brouter.de."
  strips: "In each test the waypoint was moved {drag_spots} times, {drag_per_second} times a second. Each square is one move, and a filled square means that the new route made it onto the map."
  note: "You can replay this measurement on the map at the top of the page. When you let go, Polku calculates the final route, which can differ slightly from the preview."
  stats:
    - label: "rides compared per request"
      figure: "{loops_tried_lo}–{loops_tried_hi}"
      sub: "Three suggestions were ready in {loops_on_lo}–{loops_on_hi} s in Jyväskylä, and in {loops_off_lo}–{loops_off_hi} s with nothing prepared"
    - label: "route sections with the same score as BRouter"
      figure: "{compare_legs}<small> / {compare_legs}</small>"
      sub: "{compare_same_line} of them were exactly the same, and the rest were just as good by BRouter’s own measure"
    - label: "to prepare the routing network in Helsinki"
      figure: "{prepare_hki_lo}–{prepare_hki_hi}<small> s</small>"
      sub: "It happens in the background. In Jyväskylä it took {prepare_jkl_lo}–{prepare_jkl_hi} s"
  foot: "The measurements were made on 2026-12-10 with Polku as it was then, in Chrome on a Mac, run without a window. The sport was mountain biking, and the data was Finland’s routing data. The routes were compared with BRouter’s in the Tampere area."
how:
  heading: "One trip by bike, on foot and by kayak"
  cards:
    - name: "Choose a route style"
      items: ["Favour flowing or technical trails on a mountain bike, or gravel roads on a gravel bike.", "Change the style for one leg or switch sports along the way. Polku allows time for breaks, changeovers and overnight stays."]
      page: "/guides/plan-a-route"
      label: "Plan your route"
    - name: "Try a later start"
      items: ["Polku checks the forecast for each part of the trip at the time you expect to get there.", "If a headwind slows you down, Polku recalculates your arrival times and checks the forecast again."]
      page: "/guides/route-weather"
      label: "Compare departure times"
    - name: "Take the map offline"
      items: ["Download the map and routing data in advance and you can plan a detour without a signal.", "Follow the route on your phone or export it to your watch or bike computer."]
      page: "/guides/offline-maps"
      label: "Download offline maps"
where:
  heading: "Offline routing on your own device"
  lede: "On land, Polku uses BRouter, an open source routing engine. WebAssembly lets it run in the browser on your phone. Polku prepares the local road and trail network in the background so it can find a new route while you're still dragging the line on the map."
  items:
    - "Go to **Settings → Data sources → Where routes are worked out**. This setting applies to routes on land."
    - "**Automatic** is the default. If your device can't calculate the route immediately, Polku sends the waypoints to its own routing server. If the server is slow and the data is available locally, your device starts calculating too. With the data downloaded, your device also calculates route suggestions, alternatives and previews while you drag."
    - "**On this device** keeps your waypoints off routing servers. You'll need a connection to download data for a new area and your browser's data saver must be off. If a long route needs more data than your device can hold, add waypoints or switch to Automatic."
    - "**On the server** sends routes to Polku's server. Your device only calculates a route if no server answers in time and the data is already on your device."
    - "When you allow server routing, Polku may ask BRouter's public server if its own server doesn't respond and the data isn't on your device. If BRouter doesn't respond or can't find a route, Polku tries Valhalla. Check Alerts to see if Valhalla calculated part of your route."
end: "Try route planning in Polku"
endLede: "Polku is free and works right in your browser. There’s nothing to install, and you don’t need an account."
---
