---
# The pages' one sitemap, every language with its hreflang pairs, at /_p/sitemap.xml: the map's build merges it into
# its own /sitemap.xml.
url: /_p/
outputs: [sitemap]
layout: sitemap
build:
  list: never
sitemap:
  disable: true
---
