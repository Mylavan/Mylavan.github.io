# Meal Table

A small static website for browsing meal collections as tiles.

## Open it

Open `index.html` in a modern browser. The page uses only HTML, CSS, and JavaScript, so it needs no installation or build step.

## What is included

- Three main website entry options: Breakfast, Lunch, and Dinner
- Search dishes by name, ingredients, or dish type
- Category filters generated from the selected meal's dishes, plus a saved-favourites filter
- Click a dish title to open its ingredients, estimated recipe steps, and matching source video or image
- Repeated recipe ideas share one tile while keeping their source clips available in the details
- Delete a recipe from its details; the removal is remembered in this browser
- Responsive dish tiles for desktop and mobile
- Favourites remembered in the current browser

## Where the information lives

The breakfast collection and Dinner entries are in `app.js`. The source folder contains 109 recipe JPG files; exact copies and close variations are grouped with an existing tile where appropriate. Dinner entries use the matching original videos or still images from `outputr video`. Image-only entries show a still image, and video entries show a video without an empty player. Lunch is present as a website section ready for dishes. Recipe quantities and steps are estimates where the source does not provide them, and each recipe note labels those estimates. Category filters and meal counts are generated from the items in each collection. There is no server or database yet. Favourites and deleted recipe choices use browser storage on this device and are not shared with other devices.

## Files

- `index.html` — page structure and text
- `styles.css` — layout and visual design
- `app.js` — dish list, search, category filters, and favourites
- `outputr video/` — original videos and still images used by the Dinner entries

This is a static site, so it can be hosted on a basic web server later. A shared, editable collection across devices would need a server-side database, which can be added as a next step.
