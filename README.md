# GR52 + a tent

[![kitshn](https://kitshn.yarden-zamir.com/public/badges/Yarden-zamir/gr52.svg)](https://gr52.yarden-zamir.com)

The site of our GR52 walk across the Mercantour, from Saint-Dalmas-Valdeblore to Menton, 12 to 18 September 2026: seven days with a tent, about 109 km, 6,450 m up and 7,700 m down.

**[gr52.yarden-zamir.com](https://gr52.yarden-zamir.com)**

- **The front page is the trail story**, in Hebrew and English. It has pictures and videos on the map, a map that follows the reader, the weather each day had, tips for each day, and a "Before you go" section for anyone who wants to walk the same way.
- **[/plan/](https://gr52.yarden-zamir.com/plan/) keeps the plan as it was before we left.** It has the day cards, the forecast tools, the day simulator, and the GPX for any map app.

![The story on a desktop, with the whole route on the map beside it](https://raw.githubusercontent.com/Yarden-zamir/trek-site-template/main/docs/screenshots/story-desktop.jpg)

The site is built from [trek-site-template](https://github.com/Yarden-zamir/trek-site-template). Its README explains the features, the build and the configuration.

[Start a new trek](https://github.com/Yarden-zamir/trek-site-template#start-a-new-trek) from the shared template.

## This repo

- `trek.json`: the trek's config. It sets the route, the places, Hebrew as the default language, and the story (`yarden-zamir`).
- `content.yaml`: the plan's text, in English and Hebrew.
- `log/yarden-zamir/log.yaml`: the trail story, with its days, tips, reference sections and picture captions.
- `walked.json`: where the walk left the plan. `tools/walked.py` rebuilds the GPX as walked from it and from `research/plan.gpx`.
- `site/`: the built site. `site/GR52_all-in-one.gpx` is the route as walked.
- `src/` and `tools/` build and check the site. The browser runs `site/map.js`, `site/trip.js` and `site/log.js`.

## Trip log

Open [the trail story](https://gr52.yarden-zamir.com/). The original photo links and downloads still work.

Everyone can read the log. Family members with `use` on the site card can sign in at the foot of the page.

- Select a pencil to edit the current language. Choose **Save** to publish.
- Choose **Upload pictures** for photos, videos or a Google Photos ZIP. The date and location come from the file or its sidecar.
- Hold a picture or right-click it to edit its caption, set its location, choose a cover or hide it.
- To insert an undated picture, open the day’s editor and choose **Add a picture**.

Open the pages and pictures online before a trip. The browser keeps a local copy for offline use when storage permits.
Edits and uploads require a connection. See [the deployment notes](kitshn.md) for limits and local tests.

## Update the site

```sh
uv run tools/log_pull.py   # copy published edits into the journal before manual changes
uv run src/build.py
uv run tools/links.py
kitshn check
```

Review the journal diff and include the rebuilt `site/` files in the same change.

## License

MIT for the code. The text and the pictures are ours.
