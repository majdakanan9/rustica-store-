# Majd Store restaurant menu and 3D food viewer

Responsive static restaurant site with a persistent cart, WhatsApp checkout, original food photography, and a lazy-loaded 3D/AR viewer. No database or build step is required.

## Launch locally

Serve the folder over HTTP; opening `index.html` as a `file://` page blocks local GLB loading in modern browsers. With Node.js installed, double-click `start-preview.cmd`, or from this folder run:

```sh
node tools/start_preview.mjs
```

The launcher selects a free local port and opens the browser automatically. Keep the preview window open while browsing. The Three.js runtime, OrbitControls, GLTFLoader, and `<model-viewer>` are loaded from jsDelivr and Google’s CDN when a visitor opens a 3D dish. Deploy the same files over HTTPS for mobile AR.

## 3D and AR

- Every current menu item has a matching procedural GLB under `models/`.
- Eight additional sample models cover cheeseburger with fries, pepperoni pizza, grilled chicken, Alfredo pasta, sushi, chocolate cake, salad, and steak with vegetables.
- The 3D modal uses Three.js, PBR materials, lighting, automatic spin, drag rotation, zoom, pan, reset, and fullscreen controls. It loads the selected model on demand.
- On supported mobile devices, `<model-viewer>` offers WebXR or Android Scene Viewer and iOS Quick Look. The AR control appears only after the selected model reports that AR can be activated on that device. If capability checks fail, the browser 3D view remains available.
- For AR, use a supported phone and a secure HTTPS deployment. Android Scene Viewer availability depends on Chrome and Google Play Services for AR. iOS AR uses Safari/Quick Look. Desktop and unsupported browsers get the 3D viewer only.
- The generated models are actual, lightweight mesh geometry with PBR color materials. They are procedural illustrations rather than photogrammetry scans or textured production food scans; replace any model with an approved artist-made GLB when exact appearance matters.

## Add or update a menu item

Edit the `dishes` array near the top of `app.js`. Each entry has the product name, price, description, photo crop, and `model` URL. Set `arEnabled: true` when an AR-compatible GLB is supplied. The existing cart and checkout read from that same menu entry.

To add a model, put the GLB in `models/`, set the product’s `model` to its relative URL, and add its metadata to `data/model-catalog.json`. GLB files should use meter units and place the serving dish near the origin. The provided generator scales its generated models to a 30 cm serving footprint.

## Files

- `index.html`, `styles.css`, `views.css`, `viewer3d.css` — page, carousel, and viewer UI.
- `app.js` — menu products, filters, cart, and WhatsApp checkout.
- `viewer3d.js` — Three.js viewer, controls, lazy model loading, and AR capability gating.
- `models/*.glb` — 20 procedural food models.
- `data/model-catalog.json` — model registry and AR flags.
- `tools/generate_food_models.mjs` — regenerate the procedural GLBs with Node.js.
- `tools/validate_food_models.mjs` — check GLB structure and menu/catalog associations.
- `tools/preview_server.mjs` — local HTTP preview server with a free-port selector.
- `tools/start_preview.mjs`, `start-preview.cmd` — one-click local server and browser launcher.
- `public/images/` — generated hero, menu, and store-view photos.

There is no database configured in this static project. Product updates live in `app.js`; a later backend can serve the same product fields and model URLs as JSON.

## Validation

Run `node tools/validate_food_models.mjs` to validate the 20 GLB signatures, scene meshes, PBR materials, and product associations. AR activation also requires a supported physical phone and secure deployment; it cannot be fully exercised on this desktop preview. The order is sent by the customer from WhatsApp; this site does not process payments.
