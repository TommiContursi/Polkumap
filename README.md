# Polkumap

The public pages of [Polku](https://polkumap.com), a free outdoor map and
route planner for cycling, running, hiking, paddling and swimming: the front
page, the sport pages and the guides, in English and Finnish. The map itself
is at [polkumap.com](https://polkumap.com). Found a problem on a page, or
have an idea? [Open an issue](https://github.com/TommiContursi/Polkumap/issues/new/choose).

The code is under the [MIT licence](LICENSE), the words and pictures under
[CC BY 4.0](LICENSE-CONTENT.md); Poju and the Polku logo are outside both.

## What Polku does

<!-- features: made from data/features.json by node tools/check.mjs --readme; change that file, not this list -->

### Plan routes across lakes, rivers and the sea

Plan kayaking, canoeing, SUP and open-water swimming routes across the water. Polku considers shipping lanes, reeds, mapped rocks and shallows, estimates wave exposure for your craft and plans portages around dams and rapids.

### One trip, many activities

Cycle to a lake, paddle to an island and continue on foot. Each leg has its own routing profile and pace, with activity changes included in the schedule. Polku also warns if your plan leaves your bike or boat somewhere you won’t return to.

### Weather where you’ll be, when you’ll be there

Polku estimates when you’ll reach each part of your route and combines the itinerary with forecasts up to 10 days ahead. It adjusts travel times for wind and then updates the forecast for the revised schedule.

### Find the best time to leave

Compare departures throughout the day based on rain, heat, headwinds, strong winds on water and daylight. Polku suggests favourable departure times. You can also set an arrival time and let Polku calculate when to leave.

### Detailed terrain and trail maps

Explore trail difficulty, surface, visibility and the shape of the landscape.

- **MTB and uphill difficulty.** Mountain biking difficulty S0−–S6 and estimated uphill difficulty ↑S0–↑S5, with arrows showing the climbing direction
- **Trail details.** Trail width, visibility, wet and overgrown sections, fallen trees and gates
- **Terrain relief.** Hillshade, contour intervals of 1 m at close zoom and 3D terrain
- **Finnish topographic data.** National Land Survey data for wetlands, rock formations, stones and buildings in Finland
- **Illuminated roads and trails.** See roads and trails known to be lit after dark, and distinguish missing data
- **Cycling infrastructure.** Highlight cycleways, distinguish paved and unpaved cycling surfaces, and see explicit bicycle restrictions on paths and tracks.
- **Hiking difficulty.** View mapped hiking difficulty (SAC T1–T6) on trail cards and colour trails by grade.
- **Estimated climbing difficulty.** Polku calculates uphill grades from the elevation model, terrain surface and mapped technical difficulty. Explicit mapped uphill grades take precedence.
- **Forest types and wetlands.** Distinguish coniferous, mixed and deciduous forest in Finland, Sweden, Norway and Estonia, and explore detailed Finnish wetland types.
- **Property boundaries.** Display cadastral boundaries in Finland and Norway.
- **National topographic maps.** Use Finland’s National Land Survey topographic and vector maps, and Norway’s Norgeskart and Sjøkart charts.
- **Aerial photography and overlays.** Use aerial imagery with configurable labels, roads, trails and borders, or turn the overlays off for an unobstructed view.
- **Access barriers and crossings.** Distinguish gates, fences, barriers, fords and boardwalks using mapped details and access information.

### Route planning for your activity

Draw a route, move waypoints or trace a trail with your finger. Fine-tune the route to your preferences.

- **Worldwide routing.** Use activity-specific routing, speeds and route styles in any country
- **Routing preferences.** Choose between flowing trails, technical riding, paved roads, nature paths and routes near the shore
- **Wet ground.** After rain, routing can assign a higher cost to muddy paths and wet roots
- **Alternative routes.** Compare alternatives to the same destination by additional distance and trail share
- **Interactive elevation profile.** Colour the elevation profile by gradient, surface, trail width or weather
- **Stops and overnight stays.** Schedule breaks and overnight stays and find nearby shelters and huts
- **Flexible routing.** Choose automatic routing, on-device calculation or server-side routing
- **Hybrid routing.** Automatic mode uses the server when a route cannot be returned immediately from preprocessed local data, and starts local calculation if needed
- **Private on-device routing.** With On this device, no land route waypoints are sent to a routing server
- **Freehand, trace and route drawing.** Draw along paths, draw a freehand line or trace the desired trail with your finger; combine drawing modes on a single route.
- **Activity-specific speeds.** Set your own travel speeds and use activity-specific routing preferences for individual route sections.
- **Private roads and shortcuts.** Avoid roads mapped as private by default, with an optional shortcut preference where you have permission to pass.
- **Ferry routing.** Prefer land routes or allow ferry connections. Estimated ferry crossing time is calculated separately from cycling and walking speed.
- **Avoid difficult trails and obstacles.** Prefer clearer trails and avoid mapped overgrown or muddy sections and fallen trees for supported outdoor activities.
- **Multiday itinerary.** Split a trip into days, each with distance, climbing, travel time and rest; set overnight stops and when to continue.
- **Waypoints and route editing.** Move, rename and reorder waypoints, add stops and change activity or route style for individual legs.
- **Inspect individual roads and trails.** Select a road, trail or cycleway to view its length, climbs, descents, profile, surface and available OpenStreetMap attributes.
- **Route colour analysis.** Colour the map route and elevation profile by gradient, uphill or MTB difficulty, way type, surface data, width, visibility, wind, temperature, rain or sport.
- **Interactive route breakdowns.** Compare distances by surface, terrain, weather and activity. Highlight the corresponding sections on the map by selecting or hovering over a breakdown.
- **On-device WebAssembly routing.** BRouter runs directly in your browser using WebAssembly; Polku preprocesses the routing network for fast route updates and round-trip generation.

### Weather and conditions

Explore current conditions and forecasts for the days ahead directly on the map.

- **Wind on the route.** Headwind, crosswind and tailwind, temperature and rain along the route
- **The weather on the map.** A 48-hour timeline: rain, clouds, thunder, wind, temperature and snow
- **Radar and lightning.** The Finnish Meteorological Institute’s radar and the last hour’s lightning
- **Road weather cameras.** Road weather cameras, each with its live picture and the last 24 hours as a time-lapse
- **Departure and arrival time.** Leave now, choose a departure time or set your desired arrival time
- **Hourly trip weather.** Explore daily weather summaries, hourly forecasts, feels-like temperatures, gusts and estimated waves for the times and places on your trip.
- **Animated weather overlays.** Explore animated wind, rain, clouds, lightning, temperature and snow layers; use reduced motion for a still view.
- **Weather at locations.** See forecast markers on the map and open a location’s forecast with wind, gusts, precipitation and snow depth.
- **Wind-adjusted travel times.** Polku uses the wind direction relative to your route to adjust estimated travel times and update the forecast along the revised schedule.
- **Daylight calculations.** Calculate sunrise, sunset and civil twilight for your location and date, including polar day and polar night.
- **Trip timeline.** Follow a timed trip on the weather timeline and show changing wind, rain, thunder or rough water along the route.

### Nautical maps and water routing

Combine paddling and swimming route planning with nautical information.

- **Water activities.** Routing preferences for kayaks, canoes, SUP boards and open-water swimming
- **Estimated wave conditions.** Wave exposure estimated from wind and the length of open water upwind
- **Fairways and shallows.** Avoid fairways where possible, cross them directly where necessary, and account for reedbeds, mapped rocks and shallows
- **Water-route warnings.** See fairway sections, swimming-route fairway crossings and waterway access restrictions
- **Portages and locks.** Plan portages around dams and rapids, or pass through locks
- **Nautical charts and vessel traffic.** Charted depths, nautical marks and live AIS vessel positions on the map
- **Water routing preferences.** Choose how close to shore to travel, whether to allow portages, how to handle fairways and rapids, and whether to favour sheltered water.
- **Bathymetry and shallow water.** See charted depths and use surveyed Finnish lake soundings in water-route calculation to help avoid shallows.
- **Nautical navigation information.** Display fairways, nautical marks, buoys, lights, sectors, speed limits and depths using the available regional data.
- **AIS vessel details.** Inspect reported vessel details such as course, speed, destination and position age; follow a selected vessel on the map.
- **Craft-specific wave exposure.** Different wave preferences for sea kayaks, canoes, SUP boards and swimmers help the planner compare exposed crossings and sheltered alternatives.

### Generate and compare round trips

Choose your preferred distance or duration and direction to discover new routes.

- **Start into the wind.** Choose an initial direction, including into the wind for supported activities
- **Compare round trips.** Compare three alternatives by distance, time, climbing, trail share and repeated sections
- **Water round trips.** Generate paddling and swimming loops along shorelines or around islands
- **Avoid ferries on round trips.** Cycling and running round trips exclude ferries
- **Distance or duration.** Generate a round trip from a chosen location by distance or time, and request more alternatives or edit a suggestion.

### Route analysis and warnings

Review route conditions, hazards and data coverage, with sources shown for warnings.

- **Traffic and roads.** Busy roads, road works, accidents and slippery roads
- **Access and obstacles.** Access restrictions, private roads and fallen trees
- **Daylight and darkness.** Check when your route crosses sunset or darkness, how much is lit and whether an overnight stay is short
- **Missing information.** Identify sources that could not be checked instead of treating missing data as a clear route
- **Avoid a hazard.** Reroute around a selected spot when an alternative is available
- **Steep sections and alpine terrain.** Flag steep climbs and descents, steps, technical trails and alpine hiking difficulty where the relevant data is available.
- **Data coverage and confidence.** Distinguish mapped surface information, estimates and missing data; see which sources could not check part of the trip.
- **Unrouted legs and fallback engines.** The route analysis identifies sections that could not be routed and explains why. It also indicates when a fallback router was used.

### Official routes and outdoor places

- **Official marked routes.** 11 types of marked routes from Finland’s LIPAS register, including ski tracks and snowmobile routes
- **Lean-tos and huts.** Lean-tos, huts, campfire sites and landing places
- **Follow an official route.** Use the recorded geometry of an official route directly in the planner
- **Outdoor places on the map.** Discover campsites, shelters, picnic sites, drinking water, swimming spots, harbours, toilets and bicycle parking.
- **Shops and services.** Find shops, cafés, restaurants, bars and pharmacies from OpenStreetMap near your route.

### Winter maps and conditions

- **Snow.** Snow depth and the Finnish Meteorological Institute’s snow measurements
- **Winter ways.** Ploughed paths, ski tracks, skating and snowmobile routes
- **Ice.** Sea-ice charts, winter roads and warnings of thin ice
- **Winter route timing.** Account for snow in travel times and flag freezing rain, cold, darkness and winter-road conditions.
- **Forecast snow on the landscape.** View forecast snow accumulation in the map’s 2D and 3D terrain views.

### Offline maps and routing

- **Offline route corridor.** Save maps, terrain and the current forecast along your route, with the download size shown in advance
- **Regional downloads.** Download all of Finland or selected regions, including routing data
- **Routing with no connection.** Download all of Finland’s routing data (127 MB)
- **Offline preview.** Preview the map and data available offline before leaving
- **Norwegian maps offline.** Download Kartverket’s Norgeskart topographic map and Sjøkart nautical chart for offline use in Norway.
- **Pause and resume downloads.** Pause a regional map download and continue it even after reloading the application; refresh data that has changed.
- **Offline coverage checks.** See whether downloaded areas lack required terrain, map data, contour lines, forecast or routing data before setting out.

### Save, share and export routes

- **A link to share.** A share link for a route or a single spot
- **GPX and KML files.** Import GPX and KML files and export GPX routes
- **FIT course export.** Create a FIT course file on your device for compatible Garmin, Wahoo and other devices, without an account
- **Local route storage.** Save named routes on your device
- **Multiple-track import.** Import GPX and KML files with separate tracks preserved as their own lines; plan connections between the tracks.
- **Route and settings backup.** Export your routes, current plan and settings in a single backup file, then import the file on another device or browser.
- **Share planned departures.** Share a route with its planned departure time. Opening another shared route offers Undo to restore the previous plan.
- **FIT course points.** FIT course files include route elevation, estimated moving time and course points for intermediate waypoints and mapped hazards such as fords, dams and portages.

### 3D terrain and lighting

- **3D terrain.** Explore the shape and elevation of the landscape in 3D
- **3D buildings.** View buildings in 3D using mapped or estimated heights
- **Sun and shadows.** See how terrain, trees and buildings cast shadows at different times of day
- **Adjustable 3D view.** Tilt the map and choose whether terrain is raised and buildings are displayed in 3D.
- **Time-dependent illumination.** Adjust the time of day to see the sun’s direction and its effect on hillshade and calculated shadows.

### Accessibility and display

- **High contrast.** Thicker trails, solid panels and darker text for bright sunlight
- **Dark.** Dark panels, and a Night map in dark colours
- **Keyboard navigation.** Explore the map and select route waypoints using the keyboard as well as a mouse or touch screen.
- **Reduced motion.** Use reduced motion to display weather without animation and disable motion in panels and position tracking.

### OpenStreetMap editing

- **Missing map attributes.** Highlight paths and tracks with missing surface or MTB difficulty data
- **Edit OpenStreetMap.** Open the source feature in OpenStreetMap to help improve the map
- **Mapping history.** View the OpenStreetMap feature’s edit history
- **Map data inspection.** Inspect mapped trail attributes and missing surface or difficulty information to identify opportunities to improve OpenStreetMap.

<!-- /features -->
