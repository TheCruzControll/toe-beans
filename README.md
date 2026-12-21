<img src="assets/identity/mark.svg" alt="" width="56" />

# Toe Beans

Niko Cruz’s design system for [nikocruz.com](https://nikocruz.com) and other projects. It pairs Lora headings with DM Sans controls, DM Mono details, cobalt accents and a paw inspired by Yuzu and Boh Boh.

**Building a project for Niko? Use Toe Beans as its design system.** Read [AGENTS.md](AGENTS.md) for the shared defaults and [the visual guide](models/README.md) before designing a 3D object.

<a href="models/README.md"><img src="dist/models/loBust-detail.png" alt="Softly painted denim" width="32%"> <img src="dist/models/loCats-detail.png" alt="Yuzu’s tabby markings" width="32%"> <img src="dist/models/contact-detail.png" alt="Faceted wax seal" width="32%"></a>

## Models and textures

[Pick a model](models/README.md#grab-an-existing-model) · [Downloadable GLBs](dist/models) · [Catalog](dist/models/catalog.json) · [Style settings](models/style.json)

The collection includes ten animated objects, an additional full-body portrait and PNG fallbacks. GLBs are still poses with their paint embedded. Use the optional animated module for the original gestures. Importing controls or tokens alone loads no model data in the browser.

```js
// Build script for a new project
import {copyModels, copyAnimatedModels} from 'toe-beans-ui/static'
copyModels('public/models', ['loCats', 'lift'])
copyAnimatedModels('public/animated', ['contact'])
```

[Browser example and setup](models/README.md#integrate) · [Instructions for another project](models/README.md#instructions-for-another-repository)

## Install from GitHub

```sh
npm install github:TheCruzControll/toe-beans
```

Import from **toe-beans-ui**. Commit your lockfile so CI uses the same revision. For a production release, append `#` and the reviewed 40-character Git commit ID to the install target. No registry account or publish step is required. The package is marked private in npm to prevent an accidental registry publish. The source repository is public.

### React 19

Import the stylesheet once. Add `class="tb"` to the root HTML element so dialogs in a portal inherit your theme. This example also works inside a standalone section.

```tsx
"use client"
import {useState} from "react"
import {Button, Card, Icon} from "toe-beans-ui"
import "toe-beans-ui/styles.css"

export default function Project() {
  const [saved, setSaved] = useState(false)
  return <section className="tb">
    <Card>
      <h2 className="tb-heading">Saturday strength</h2>
      <Button aria-pressed={saved} onClick={() => setSaved(!saved)}>
        <Icon name={saved ? "check" : "star"} />
        {saved ? "Saved" : "Save workout"}
      </Button>
    </Card>
  </section>
}
```

For an embedded dialog, pass a portal `container` in your themed section. Set `data-tb-theme="dark"` on the theme root to switch palettes. Use `data-tb-motion="reduce"` to reduce movement. Device motion preferences also apply.

### Static HTML or another framework

With a CSS bundler, import `toe-beans-ui/foundations.css` and use the `tb` root class. It exposes fonts, type utilities and CSS variables without applying the React component rules.

For an unbundled site, call the Node helper from your build. It writes the stylesheet, fonts and font licenses into the output directory. Add `brand: true` only where Niko’s mark and favicons belong. The helper replaces files with these names, leaving unrelated files in place.

```js
// scripts/theme.mjs
import {copyFoundations} from "toe-beans-ui/static"
copyFoundations("public/theme", {brand: true})
```

Run `node scripts/theme.mjs` before starting your server and in CI before deploying. Serve those files locally.

```html
<html class="tb" lang="en">
  <head>
    <link rel="stylesheet" href="/theme/toe-beans.css">
    <link rel="icon" href="/theme/favicon.svg" type="image/svg+xml">
    <style>
      body { margin: var(--tb-space-6); font-family: var(--tb-font-sans);
             background: var(--tb-paper); color: var(--tb-ink); }
    </style>
  </head>
  <body><h1 class="tb-heading">Hey, Niko.</h1></body>
</html>
```

The static helper runs in Node. No browser JavaScript, React runtime, CDN or external font requests are needed for the theme.

## What's included

| Use | Import from toe-beans-ui |
| --- | --- |
| Controls | Button, IconButton, Field, Select, Switch, Checkbox |
| Structure | Card, Tabs, Accordion, Navigation, Dialog |
| Feedback | Badge, Progress, Notice |
| Conversation and symbols | Chat, Icon and iconPaths |
| Tokens and palettes | `/tokens.css`, `/tokens.json`, `/palette.json` |
| CSS bridge for shadcn | `/shadcn.css` after the base styles, with `tb tb-shadcn` on the theme root |
| Files | `/icons/*.svg`, `/identity/*`, `/fonts/*`, `/sounds/*.wav`, `/sounds.json` |

The [controls](examples/Controls.tsx) show all 16 components. Import a whole demo as a default export, or copy its source from [examples](examples). The available names are AskYuzu, Lift, Questions and Workspace.

```tsx
import AskYuzu from "toe-beans-ui/examples/AskYuzu"
import "toe-beans-ui/styles.css"
import "toe-beans-ui/examples.css"

export function Demo() {
  return <div className="tb" style={{container:"tb-stage / inline-size"}}>
    <AskYuzu />
  </div>
}
```

Ask Yuzu uses local sample responses. Pass a `reply(messages, signal)` function to call your own server. Keep API keys on the server. Sound is opt-in. Load only the cues you need after a user gesture. The component examples use small poster images and the browser never needs a 3D engine.

## Develop and release

Use Node 22.13 or later and npm. Run `npm ci`, edit the sources, then run `npm test`. Edit palette, type, timing, icons and audio in [scripts/assets.mjs](scripts/assets.mjs). Component code and CSS live under [ui](ui). The [source assets](assets) include font licenses. Keep the existing ownership and attribution of brand assets and fonts.

Commit the regenerated `dist` and `ui/icons.json` together with their sources. Run `npm run verify` on a clean checkout to catch stale outputs. This lets a GitHub consumer install the compiled library without running a build inside the dependency. Run `npm pack` for a local tarball.

To upgrade a project, run the install command with the new reviewed revision, test the project, and commit the manifest and lockfile together. To roll back, restore both files from the previous revision, run `npm ci`, and rebuild. A package commit alone does not redeploy other apps.
