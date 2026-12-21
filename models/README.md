# Toe Beans · Model guide

**Paint small. Render sharp.** A Toe Beans model should feel like a keepsake you could select in a late PS1 or early PS2 menu. The outline has confident, angular cuts. The color inside is soft, a little uneven and visibly painted. You should be able to tell where the triangles meet and still feel the difference between denim, fur and paper.

| [Denim](../dist/models/loBust-detail.png) | [Tabby fur](../dist/models/loCats-detail.png) | [Paper and wax](../dist/models/contact-detail.png) |
| --- | --- | --- |
| ![Angular collar over soft indigo pockets](../dist/models/loBust-detail.png) | ![Yuzu’s angular cheek and painted brow stripes](../dist/models/loCats-detail.png) | ![Folded cream paper and a faceted red seal](../dist/models/contact-detail.png) |
| Cut the collar and shoulders into planes. Paint seams into dark indigo, with one worn blue edge and a tiny warm button highlight. | Shape the ears, jaw and paws in geometry. Paint stripes in clumps that wrap around the cheeks. Reserve the strongest contrast for eyes and white socks. | Use broad, low-contrast ivory patches. Give the fold a warm gray edge. Build an uneven polygonal rim and a few distinctly lit facets for the seal. |

These are close views rendered from the source models. Click a material name for the full-size study. [Machine-readable settings](style.json) · [Model catalog](../dist/models/catalog.json) · [Agent instructions](../AGENTS.md)

## How to make another object

1. **Block in the silhouette first.** Start with an orthographic view and slightly uneven proportions. Spend geometry on the outline, an overlapping layer or a joint. Let the broad faces stay quiet. Existing models span 192–2,608 triangles. The envelope uses 1,573, the dumbbell 988 and the pair of cats 1,156. These are references, not quotas.
2. **Paint at the final texel density.** Start with one 128-pixel-wide RGB texture sheet. Allocate a few patches to each material. Height varies with the object. Use a midtone, a broad shadow, a worn edge and one small highlight. Try clustered 2–5 texel marks for wear. Keep a margin around UV islands. Repeat the same color where a face should stay flat. Check that marks stay attached when the mesh rotates.
3. **Keep the softness inside the shape.** The portfolio uses linear filtering for both magnification and minification, clamp-to-edge wrapping and no mipmaps. This lets adjacent texels blend gently while the outline stays crisp. Avoid high-resolution photographs, noisy grain over the screen, hard nearest-neighbor squares, a blur pass over the whole object and smooth plastic reflections.
4. **Paint the light.** Give adjoining faces slightly different values. Let upward planes feel brighter and tuck shadow under overlaps. The web shader multiplies the sampled color by each face’s light, then rounds channels in roughly 6/255 steps and keeps darks above pure black. Its software fallback uses bilinear sampling with a simpler clamp. The portable files bake the shading into a repacked texture and use an unlit material. In Blender, use material preview with the embedded texture and avoid adding another studio light pass. The repacked image is wider because each lit patch gets its own gutter.
5. **Frame it like a small physical object.** Use the catalog’s yaw and pitch in degrees as a starting view. Keep the object grounded over a small, soft blue contact shadow supplied by the host. Leave space for its largest pose. Preserve the warm paper around it. No outline, floating halo or permanent selection ring. Provide a visible keyboard focus treatment for the control.
6. **Give it one recognizable action.** A flap pivots at its crease before the letter comes up. A dumbbell rises from the handle as one piece. Yuzu washes a paw while Boh Boh takes his time waking up. Provide a calm rest pose between gestures. Ease into and out of interaction. Show a composed still for reduced motion or unavailable rendering. Sound stays opt-in.

**Example brief for a new model**

> Make a small cassette player for the Toe Beans shelf. In orthographic view, cut two corners into the case and raise the play button. Paint the case in worn charcoal, add one cobalt index mark and put two soft reflections on the cloudy tape window. Use a 128-pixel-wide texture sheet, linear filtering and flat, painted face lighting. On focus, depress the key and turn only the reels. Keep the case planted. Compare it beside the envelope at 96 px and the denim at 640 px.

## Grab an existing model

The GLBs contain geometry, UVs and an embedded texture in a still pose. Open one in Blender or a glTF viewer. The two cats are separately selectable in one file. For the original gestures, use the animated module below. PNGs are ready-made small or reduced-motion fallbacks.

| Preview | Model and GLB | ID | Reference |
| --- | --- | --- | --- |
| <img src="../assets/objects/loCats.png" width="88" alt=""> | [Yuzu and Boh Boh](../dist/models/loCats.glb) | `loCats` | White socks, flame point coat and blue eyes |
| <img src="../assets/objects/loBust.png" width="88" alt=""> | [Niko in denim](../dist/models/loBust.glb) | `loBust` | Portrait, collar, small painted features |
| <img src="../assets/objects/me.png" width="88" alt=""> | [Niko standing](../dist/models/me.glb) | `me` | Full figure for detail views, GLB and PNG only |
| <img src="../assets/objects/contact.png" width="88" alt=""> | [Letter](../dist/models/contact.glb) | `contact` | Paper, mail stripes and wax |
| <img src="../assets/objects/lift.png" width="88" alt=""> | [Dumbbell](../dist/models/lift.glb) | `lift` | Painted weight plates and metal grip |
| <img src="../assets/objects/github.png" width="88" alt=""> | [GitHub laptop](../dist/models/github.glb) | `github` | Hinged screen and painted keycaps |
| <img src="../assets/objects/postman.png" width="88" alt=""> | [Postman](../dist/models/postman.glb) | `postman` | Highlight on a beveled coin |
| <img src="../assets/objects/meta.png" width="88" alt=""> | [Meta](../dist/models/meta.glb) | `meta` | Blue ribbon with a moving highlight |
| <img src="../assets/objects/blend.png" width="88" alt=""> | [Blend](../dist/models/blend.glb) | `blend` | One continuous folded mark |
| <img src="../assets/objects/sfsu.png" width="88" alt=""> | [San Francisco State](../dist/models/sfsu.glb) | `sfsu` | Raised lettering |
| <img src="../assets/objects/boris.png" width="88" alt=""> | [Boris](../dist/models/boris.glb) | `boris` | Three separately selectable cards |

The [up](../assets/objects/up.png) and [down](../assets/objects/down.png) navigation arrows are PNGs. The portrait and cats are Niko’s personal identity. Product and school marks belong to their owners. The Boris card faces use the three supplied League of Legends portraits owned by Riot Games. Keep these references in their proper context. This library grants no new rights to brand marks, portraits or third-party artwork.

## Integrate

Install the package using [the repository setup](../README.md#install-from-github). For a bundler, the paths are `toe-beans-ui/models/loCats.glb`, `toe-beans-ui/objects/loCats.png`, `toe-beans-ui/models/catalog.json` and `toe-beans-ui/models/style.json`. Use a URL or file loader for binary imports.

For an unbundled app, run either helper at build time. Both take an explicit list of IDs. They write only the selected files, overwriting matching names.

```js
import {copyModels, copyAnimatedModels} from 'toe-beans-ui/static'
copyModels('public/models', ['loCats', 'contact']) // GLB + PNG
copyAnimatedModels('public/animated', ['contact']) // browser module + PNG
```

Use an explicit CSS size for the canvas. Keep the image visible until the browser can mount the model. Give interactive controls their own text label. Call the returned cleanup function when removing the canvas.

```html
<div style="width: 12rem; aspect-ratio: 1">
  <img src="/animated/contact.png" alt="Airmail envelope" width="192" height="192">
  <canvas hidden aria-label="Airmail envelope" role="img"
          style="width:100%; height:100%"></canvas>
</div>
<script type="module">
  import {mountModel} from '/animated/toe-beans-models.mjs'
  const canvas = document.querySelector('canvas')
  const unmount = mountModel(canvas, 'contact')
  canvas.previousElementSibling.hidden = true
  canvas.hidden = false
</script>
```

The module uses the portfolio’s WebGL renderer with a software fallback. It plays the shelf gestures, pauses offscreen and respects reduced motion. It makes no requests for private data or GitHub activity. For the complete portfolio, `copyPortfolioModels(directory)` reproduces the four classic scripts and 13 PNGs in their original paths. Gallery images, idle videos, input handling and website content stay in the portfolio.

## Authoring and verification

Run `npm run demo:models` and serve the generated `.model-demo` folder, for example with `python3 -m http.server 8000 --directory .model-demo`. The [demo](../examples/models.html) lets you inspect a model at different sizes and switch between motion and its poster.

- [library.mjs](library.mjs) lists the collection. [data](data) contains source meshes and paint. [runtime](runtime) holds the renderer, gesture code and browser adapter. The two script templates use placeholders that `sources()` fills at build time. Never evaluate untrusted model scripts.
- For a new object, see the [packing notes](data/README.md) and add its ID and metadata to the library and type declarations. Keep the order of triangles used by joints stable. Add a square PNG in `assets/objects`. A GLB import alone will not create a web animation.
- Run `npm test` to regenerate the portable files, validate every GLB and exercise the web paths. Inspect still, hover and return to rest at 96, 240 and 640 px. Rotate through the back, watch for texture seams, and check both light and dark backgrounds. A fabric seam should soften when enlarged. A collar edge should stay angular. Compare against the three studies above.
- Commit the source and regenerated outputs together. Run `npm run verify`. Consumers should pin the reviewed revision and regenerate their files.

## Instructions for another repository

Copy this paragraph into that repository’s root `AGENTS.md`, preserving its own workflow instructions.

> Use [Toe Beans](https://github.com/TheCruzControll/toe-beans) as the design system for this project. Use its components, tokens, typography, motion and assets by default. Read the installed `toe-beans-ui/AGENTS.md` and [model style guide](https://github.com/TheCruzControll/toe-beans/tree/main/models) before adding UI or 3D work. Reuse the catalog IDs. Keep new models low-poly with crisp silhouettes, soft painted low-resolution textures, per-face lighting and object-specific movement. Put reusable changes upstream and pin a reviewed revision here.
