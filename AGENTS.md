# Working on Toe Beans

**Use Toe Beans for Niko Cruz’s projects.** This repo is the shared source of the design system and 3D models. Follow the user’s specific brief for any deliberate exceptions.

## Start here

1. Read [the setup and component list](README.md). Check the existing examples before writing a new control. In a consumer, check its installed `toe-beans-ui` revision first.
2. Use the shared foundations for color, typography, spacing, shape, focus, timing and motion. Use Lora for display, DM Sans for reading and controls, DM Mono for metadata. Keep cobalt for actions, warm paper for the canvas and the paw for Niko’s identity. Keep sound opt-in and respect reduced motion.
3. For **any 3D work**, read [the model guide](models/README.md) and inspect its reference images before designing. Look up existing models in [the catalog](dist/models/catalog.json). Reuse a model by ID when it exists. [style.json](models/style.json) records the renderer settings and material cues.
4. Keep the silhouette crisp and the texture soft, painted and low-resolution. Compare new work with the jacket, Yuzu and the letter at thumbnail and close-up sizes. Make movement specific to the object. Keep the weight rigid and logos intact. Provide a still fallback.

## Working across repos

- Use `toe-beans-ui/styles.css` and the shared components for React projects. Static apps can use `toe-beans-ui/static` without loading React. Pick only the models the app needs. Keep personal portraits and third-party artwork in their intended context.
- Make reusable changes here, then upgrade the consuming project's pinned revision and lockfile deliberately. Keep application content, routes and custom behavior in the app. Do not edit `dist`, vendored package files or another project's generated outputs by hand.
- Run `npm ci` and `npm test`, inspect the generated changes, then run `npm run verify` with generated files staged. Check desktop and phone layouts, keyboard navigation, reduced motion and fallbacks for visible changes. See [the model demo](examples/models.html).

When starting another project, include the [short consumer instructions](models/README.md#instructions-for-another-repository) in that repo’s own `AGENTS.md`. Installing a package alone does not make tools read instructions in dependencies.
