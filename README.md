# @demo/design-system

Material UI design system for the Prode demo app. See [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) for the component catalog, tokens and usage rules.

```bash
npm install
npm run typecheck
```

Consumed by the app through `"@demo/design-system": "file:../design-system-demo"` with `install-links=true` (the package is copied into `node_modules`, so peers resolve from the app). After changing the design system, run `npm run ds:sync` in the app (a plain `npm install` does not refresh the copy).

**Dev note:** `next dev` caches `node_modules` packages by version. If a design-system change doesn't show up after `ds:sync`, delete `.next/cache` in the app (or bump the version in `package.json`).
