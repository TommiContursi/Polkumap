# Polku's pages: their design system

The pages beside the map (the front page, the sport pages and the guides) have a design system of their own, apart
from the map's. They share the map's two typefaces and the brand's colours. Everything below is in
`assets/_p/css/pages.css`, written once; a page adds no styles of its own.

## Tokens (`:root`)

- **Colours:** Kuusi `#024237` (and `--kuusi-2`, `--kuusi-3`), Lakka `#febf1f`, Tuohi `#fdf4e7` (the page), Paper `#fffaf2`,
  Ink `#271e18`, Muted `#41574b`, Edge `#dbd3c3`, on-green words `--on-green`, `--on-green-2`.
- **Type:** `--face-display` Bricolage Grotesque for headings and figures, `--face-text` Atkinson Hyperlegible Next for words,
  as in the map. Sizes `--step-1` (h3), `--step-2` (h2), `--step-3` (h1), `--figure` (a counted number). Both fonts are
  cut down to the characters English and Finnish need; a new language checks its letters are in them.
- **Space and shape:** `--gap`, `--section` (a band's padding), `--radius`, `--shadow`, `--ease`.

## Parts

| Part | Classes | Used for |
|---|---|---|
| Masthead | `.masthead`, `.wordmark`, `.nav` (`.nav-drop` with `.nav-pop`, `.nav-top`), `.menu` (`.menu-button`, `.sheet`, `.sheet-tiles`), `.lang` with `.flag` | the bar at the top of every page |
| Band | `.band`, `.band-green` (Kuusi with contour lines), `.band-paper` | every section |
| Section head | `.head` (h2 beside its `.lede`) | a section's opening |
| Hero | `.hero`, `.hero-shot`, `.screen`, `.phone`, `.crumbs` (the page's kind) | a page's first band |
| Film | `.film-hero` (`.film-words`, `.film` with `.film-bar`), `partials/film.html` | the front page's first view: a film of Polku's own map that fills the screen, with the words on a band that leans as the film's bands do |
| Buttons | `.button-lakka` (the one action), `.button-line` (secondary action, light fill on green, dark outline on paper), `.button-small` | actions |
| Feature | `.feature` (`.feature-phone`), `.shot` (`.shot-phone`, `.shot-card`), `.ticks` | a feature with its picture and list; `.shot-card` (a guide step's `card: true`) is one card of the map, as wide as the phone, so its words stay as big as on the map |
| Picture link | `.shot-open` with its `.open-tag` (`.open-word`) | a screenshot that opens the map in the state it shows |
| Words | `.prose`, `.credits` | a sport page's or a plain page's Markdown: headings, paragraphs, lists as ticks, its pictures; the credits' list |
| News | `.release-feed` with a `.release-day` a day | What's new: the date beside the day's highlights, above them on a phone. The map's build writes the days |
| Topic | `.topics` (links to the headings), `.points` with `.lead` | the Features page: a topic's picture, what people ask for first, and then the rest |
| Card | `.cards`, `.card`, `.step-n` | features without a picture, a guide's steps |
| Figures | `.tally` (`partials/tally.html`), `.teaser` | what Polku has, a closing line with the action |
| A trip | `.legs`, `.trip-day`, `partials/trip.html` | one real trip leg by leg on the day's line (upright on a phone), and the day under the route |
| Map cards | `.map-cards`, `partials/map-cards.html` | One kind of map, or the map for a sport: a picture that opens it, a name, two or three sentences |
| Poju | `.poju` (the sprite), `.poju-scene` (a scene beside a picture) | Poju |
| Field guide | `.device` (with `data-step` on the guide's parts), `.pin` on a `.shot` | Poju in a guide's corner, saying what the part in view is about; a pin makes him look at it and explain it |
| Bench | `.bench` (`.seg`, `.pad` with `.pad-map` and `.r-new`, `.r-old`, `.r-web` over their `.halo`, `.finger`; `.bench-run`, `.legend` with each engine described in a `small`, `.bench-say`, `.bench-try` (the place's route in Polku), `.bench-note`) | a measured drag replayed over Polku's map, one line for each engine |
| Pull | `.pull` (`.pull-pic`, `.pull-run` with its label, value and slider), `partials/pull.html` | frames of Polku's own map or of one of its views, moved by the slider or by a finger on the picture. The track uses `--kuusi-3` on light surfaces and `--on-green-2` on green. Forced colours keep the native slider. |
| Strips | `.strips`, `.strip` with `.cells` | one recorded drag, a cell a move, lit where a line was drawn |
| Stats | `.stats` | three measured figures, each with its range and a line on it |
| Notes | `.lede`, `.note` | under a heading, sources |
| Footer | `.footer`, `.footer-links` | two columns (one on phones): what Polku is and its alternative addresses, links from `hugo.toml` (`menus.footer`), visible social links and a separate copyright and licences line; imagery credits beside the maps |

## Field pages

Sport pages open with the terrain spread, guides with an example and numbered steps. Keep the whole manual readable in normal document order. The contents list links to headings. Any sliders, pins or map switches are optional. The mountain biking page and the route generator use custom examples (field: true) with the same notes and onward links.

## Structure

- **The front page** opens with Polku's map, moving: a film in which maps and weather roll over one mountain in
  the same flight, and then over other places, each named beside Pause. Up to 900 px wide the film is above the words, in full, down to an edge that leans. The film's sources are on the credits page, which the footer links to. Every feature below reads in one order at every width: the words, the picture with its slider, then the button to the map. A link below the two actions leads to the founder’s story. The route generator, activity history, route weather and wave estimates follow the film, followed by the map grid,
  sport pages and the remaining interactive examples. The Alpine relay links to a real route and labels the simulated weather
  upfront. The founder’s heading and byline sit above two balanced columns of complete paragraphs, stacked on small screens. An About link follows the story, then the frequently asked questions (`.faq`): what somebody new asks before using Polku, each opening to a short answer that says plainly what doesn't work. They are in the front page's own text (`faq`). Topics and the final map action close the page.
  The departure time stays put until the reader changes it. The stories use the interactive frames or a linked map image, with the text and picture alternating sides on desktop.
  A count belongs here when it tells people what they get, not how the work was done. The whole list of features is on Features alone.
- **Features** (`layouts/features.html`) opens with what Polku is, a picture and one trip as an example. Then each topic in the
  front matter's `topics` has its picture, its first of the four firsts, and its items. Every item is in
  sight, those with `detailOnly` last: a feature behind a button isn't read. The items' names are what the eye runs along.
- **Sport pages** say what Polku does for one sport, for searches like "maastopyöräilykartta", not how to do the sport. A
  hero, then their words in Markdown, in the same order on each: what the map shows, the layers that help (each name opens
  the map with that layer on), how the route is chosen in the background and its styles, suggested routes, the profile and
  the weather, offline and the watch. Two pages may say the same thing. Then the guides that go on from there (`guides`).
- **Guides** show how one thing is done, step by step, for searches like "reitin suunnittelu": numbered steps (`steps`),
  each with the picture of that step from a phone (`phone`) where there's one, and every button by the name it has in the
  app, in bold. Then, in Markdown, what happens in the background and what people ask. Poju's field guide (`device`) is on
  the paddling guide.
- **Feature pages** show one thing Polku does and let the reader try it, such as the drag bench on Routing.
- **Plain pages** (About, Data and credits, Privacy) are a heading on the green and their words in Markdown. The credits list comes
  from `data/credits.json` through the `credits` shortcode, and `tools/check.mjs` fails a credits page that leaves a source out.
  A source says in a sentence what Polku has from it. A credit whose words a licence sets stays in its own language on every
  page, marked with `lang`.

## Rules

- **The masthead holds Open the map at every width** and stays at the top while the screen has room for it. Its menu's
  groups and pages are in `hugo.toml` (`menus.main`), only pages that are built; a group with `params.tiles` shows its pages
  as tiles in the phone's menu. On a big screen each group is a dropdown, even with one page in it, and standalone pages are direct links. Dropdowns open on hover with
  a mouse and scroll if the links exceed the height below the header. On a phone one Menu opens the sheet. The menus are `<details>`, so they work without JavaScript.
- **The language link goes to the same page in the other language,** with the language's flag beside its name, never the flag
  alone; `tools/check.mjs` fails a language link that goes anywhere else. A language names its flag in its params (`flag`, a
  file in `assets/_p/img/`).
- **Numbers come from data.** A page names a number as `{key}` from `data/facts.json`; `tools/check.mjs` fails a section
  marked `data-figures` that shows any other number, or other numbers than its other languages.
- **Words come from the content files,** one per page per language; the templates have no words of their own, and the
  interface strings are in `i18n/`.
- **Every link into the map opens the page's own map:** its sport, layers and view from the page's `open` (or a
  picture's own), in the page's language, made by `map-link.html`; `tools/check.mjs` fails one in another language, with
  an id the map doesn't know, or with no sport on a sport page or a guide. **A screenshot is a link into the map** in the
  state it shows, with Open the map ↗ in its top right corner (the arrow alone on a phone, clear of a guide's pins), and
  `tools/check.mjs` fails one that isn't;
  Routing's bench pictures stay a replay, with their own "Drag this route yourself in Polku" under them.
- **Lakka is for the one action, the winning number and the marks that point the way:** a guide's step numbers and pins, the device's light.
- **Poju appears where he helps:** in a page's hero, beside the picture he acts out, and on a guide as the field guide in
  the corner, which folds away. He is a still picture until someone reaches for him; without his sprite the page reads the
  same.
- **A pull shows Polku itself, never a drawing of it.** Its frames are captured from the app and stand in `assets/_p/pull/`, its
  values in `data/pulls.json`, and a note says when the weather or the history in it is made up. The first picture is there without
  JavaScript. The frames load when it comes near, and with data saving on only when someone takes hold of it. It moves once by
  itself when it's in view, for under five seconds, and not at all with reduced motion.
- **The film shows Polku itself too.** It's captured from the app a frame at a time, a view after another, and joined in
  bands (`assets/_p/film/`). Its still is there at once; the film is fetched when the page is up, a smaller one on a phone, plays without sound and has a
  Pause. With reduced motion or data saving on it's fetched only when someone asks for it. The words and names are HTML.
- **Clips move a picture among the text.** A picture `assets/_p/shots/<name>.webp` with `assets/_p/clips/<name>.mp4` and `<name>-av1.mp4`
  beside it is the clip's first frame, and `shot.html` plays the clip over it once it's in view, by the film's rules. One lasts under ten
  seconds, loops without a jump, is 1280 × 800 and weighs about a megabyte or two. It still opens the map. Don't put two beside each other.
- **A bench replays what was measured and says so.** Its data loads when someone reaches for it; Play and a time slider
  drive it by touch, mouse and keyboard; with reduced motion it shows the end, still; the result is said once, at the end.
  Its lines differ by pattern and width, never by colour alone, and each has a halo so it reads over the map.

### Poju in context

- Keep the corner and hero Poju facing the page, with a left-facing rest pose when placed to the right of content. Only
  the hero or an explicit guide pin steers his gaze.
- A scene belongs next to the thing it illustrates: a map opening in the guides, the bike by the trails, the kayak by the
  water. Keep the shot, labels and buttons unobstructed. On a phone, the folded device stays away from the right-hand hero
  art, and when opened, its tiny Poju faces the adjacent text. A new copy in the same viewport needs a distinct job.
- A scene pairs a WebP still with an eight-frame strip in `assets/_p/poju/`. Only one scene plays at once; a scene can be
  replayed, and stays a still when motion is reduced. The guide device starts folded on a phone and can be opened from a
  picture pin.
