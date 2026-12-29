---
title: "Route generator, alternative routes and offline routing | Polku"
description: "Plan a ride, hike or paddle. Compare alternative routes, use your Strava or Garmin history to find new trails and see how Polku calculates routes offline."
translationKey: "routing"
layout: "routing"
kind: "Routing"
h1: "Route planning on land and water"
lede: "Choose a sport and mark your start and destination on the map. You can favour technical trails on a mountain bike, paved roads on a road bike or sheltered stretches of shoreline in a kayak. If you only have a starting point in mind, Polku can suggest routes based on time or distance."
contents: "On this page"
links:
  - {id: "loops-h", name: "Route generator"}
  - {id: "alternatives-h", name: "Alternative routes"}
  - {id: "been-h", name: "Strava and Garmin history"}
  - {id: "reach-h", name: "Travel time map"}
  - {id: "water-h", name: "Routing on water"}
  - {id: "speed-h", name: "Routing speed comparison"}
  - {id: "where-h", name: "Offline routing"}
open: "/?v=1&r=wzrnJof%60wCod%40fEw%7CAoK&m=aa&a=mtb"
bench:
  heading: "Routing speed as you drag a waypoint"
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
    heading: "Generate routes by time or distance"
    text:
      - "Choose **Suggest routes**, mark your starting point and set a time or distance. For a two-hour mountain bike ride, for example, you can ask for as much singletrack as possible. You can include a place you want to visit or ask to ride into the wind on the way out."
      - "Polku can calculate hundreds, sometimes thousands, of rides on your device. It compares the estimated riding time with the two hours you asked for, works out how much of each ride is on trails and checks how much ground you'd cover twice. Polku picks the three distinct rides that best match your preferences. If your device cannot run the search, the routing server suggests rides in different directions."
    label: "Mountain bike ride distance"
    note: "Finale Ligure, Italy. Each colour marks a different ride. Change the distance to compare the three suggestions at each length."
    guide: {page: "/guides/route-generator", label: "Generate your own route"}
  - id: "been"
    heading: "Find new trails with your Strava or Garmin history"
    text:
      - "Import your Strava or Garmin activity history as a ZIP file to see the roads and trails you've already covered. The route generator can then use that same map to find trails you've missed. Choose **New to me** and Polku will look for rides or runs that cover as much new ground as possible."
      - "Each suggestion shows the percentage of the route that would be new to you. Your activity history stays on your device."
    guide: {page: "/guides/new-trails", label: "Import your activities"}
  - id: "reach"
    heading: "Travel time map for running and cycling"
    text:
      - "Polku shows which roads and trails you can reach at your own pace. Open **How far can I go?** and set a time limit for a one-way trip or a round trip. You can also set a specific time to be back at your starting point."
      - "Polku calculates travel times on your device using the local road and trail network. Your sport, route style, the gradient and the surface all affect which roads and trails appear highlighted. Tap any highlighted trail to plan a route there."
      - "To shorten a ride you have already planned, tap the arrival time and set an earlier return. **Fit to your time** shows where to turn off and how much distance you would save."
    label: "Trail running, total time out and back"
    note: "The green marker shows the start in Laajavuori, Jyväskylä. Yellow lines show where you could run and still get back within the time shown. The estimate excludes wind and stops. Routes avoid ferries."
  - id: "water"
    heading: "Paddling routes for kayaks, canoes and SUPs"
    text:
      - "Polku uses a separate routing engine for paddling and swimming. Mark your start and destination and Polku finds a route around islands and headlands. Choose **Keep sheltered** under **Route style** to favour stretches sheltered from the wind, even if it means paddling a little further."
      - "On lakes and among islands, Polku estimates wave heights using the forecast wind speed and direction at the time of each crossing and the distance the wind can blow across open water. If you change your departure time or add a stop, the forecast updates to match your new itinerary."
    guide: {page: "/guides/paddling-route", label: "Plan a paddling route"}
compare:
  heading: "Alternative routes for a whole ride or just one section"
  lede: "Pause briefly after adding or moving a waypoint and Polku can show alternative routes to the same place. On a bike, you might see a route that follows the cycleway alongside a main road or one with less climbing."
  steps:
    - name: "Compare three rides"
      shot: "loops-compare.webp"
      alt: "Elevation profiles for three mountain bike rides near Tampere on the same scale."
      text: "Tap **Compare** to see the elevation profiles side by side. Compare trail difficulty, how much of each ride follows the shoreline and which sections have street lighting. The map shows where those sections are. Tap **More routes** to get new suggestions."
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
  lede: "Polku recalculates the route as you drag it. This comparison shows how often Polku and BRouter updated the route on screen during the same drag on the same Mac using the same map data. It also shows the results for the public BRouter server at brouter.de."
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
