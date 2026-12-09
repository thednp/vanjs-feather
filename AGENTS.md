# vanjs-feather

## Project Overview

`vanjs-feather` is a TypeScript library providing all 287
[Feather icons](https://feathericons.com) as [VanJS](https://vanjs.org)
components. Each icon is a plain function `(props?) => SVGSVGElement` built on
`van.tags(svgNamespace)`, so icons work anywhere VanJS elements work and accept
reactive VanJS state/derived values as props.

Consumers import named icons from the package root (`vanjs-feather`) or from
per-icon subpaths (`vanjs-feather/Activity`), which map to individual ESM
files in `dist/`. A UMD build (`dist/index.umd.js`, global
`VanJSFeather`) is exposed through the `browser` field.

## Documentation

- [README](README.md): installation and usage (plain and JSX) examples.
- [llms.txt](llms.txt): concise summary, install commands, and source map.
- [Demo](demo/README.md): the SSR/SSG demo application and its scripts.

## Project Map

- `src/index.ts`: re-exports every icon component.
- `src/icons/*.ts`: one file per icon, following a single generated pattern
  (see Code Conventions). Generated from Feather with the VanJS converter;
  `experiments/generate.ts` is the local regeneration script.
- `src/FeatherIcon.ts`: shared icon builder. Applies the Feather defaults
  (`xmlns`, `viewBox: "0 0 24 24"`, `fill: "none"`, `width`/`height: 24`,
  `stroke: "currentColor"`, `"stroke-width": 2`, round line caps/joins) and
  drops falsy props before merging caller props over the defaults.
- `src/types.ts`: `SVGProps`, the full set of SVG element attribute props.
- `src/index.test.ts`: the test suite. Iterates every export and renders each
  icon in happy-dom; one additional test covers reactive/state props.
- `demo/`: workspace package (`vanjs-feather-demo`) with the VanJS SSR/SSG
  site: Express dev/production server, prerender script, Tailwind styling.
- `docs/`: committed GitHub Pages output generated from `demo/`. Never edit
  by hand; regenerate with `vpr build:docs`.
- `vite.config.ts`: Vite+ `pack`, `check`, `test`, and staged configuration.
- `dist/`: generated package bundles and declarations, tracked in git. Never
  edit by hand; rebuild with `vp pack`.
- `experiments/`: gitignored local scratch and icon-generation scripts. Not
  library source, not formatted or linted.

## Development Commands

Use Vite+ commands from the repository root:

```sh
vp install                 # Install dependencies after pulling changes.
vp check                   # Check formatting, lint, and TypeScript types.
vp check --fix             # Apply safe formatting and lint fixes.
vp test                    # Run the test suite once.
vp test watch              # Run tests in watch mode.
vp pack                    # Build the library into dist/.
vpr build:docs             # Rebuild the demo site into docs/.
vpr dev                    # Run the demo development server.
vp toolchain               # Inspect active Vite+ tool versions.
```

`vp test`, `vp build`, and `vp dev` are built-in commands. Use `vp run <name>`
(or `vpr <name>`) when intentionally invoking a `package.json` script or
configured task with that name — for example `vpr build` runs `vp pack`,
because `vp build` alone is the Vite app build. Run TypeScript scripts with
`vpx <file>` (e.g. `vpx experiments/generate.ts`) rather than adding `tsx`,
`ts-node`, or Deno. The `vp run` task runner does not expand shell globs, so
keep script paths glob-free.

## Code Conventions

- Follow the existing strict TypeScript configuration and avoid `any` in new
  library code.
- Keep relative source imports consistent with existing files, including their
  `.ts` extensions. Tests and `vite.config.ts` may use the `~` alias for `src`.
- Icon files follow one exact pattern: import `van` from `vanjs-core`,
  `FeatherIcon`/`svgNamespace` from `../FeatherIcon.ts`, and the `SVGProps`
  type from `../types.ts`; export a named `const <Name>` component that
  returns `FeatherIcon(props, ...children)` with children created from
  `van.tags(svgNamespace)`. Preserve this pattern when adding or fixing icons.
- To add an icon: create `src/icons/<Name>.ts`, export it from
  `src/index.ts`, and add `"./<Name>": "./dist/<Name>.js"` to
  `exports` in `package.json` (`vp pack` also regenerates exports on build).
- Attribute props use kebab-case names (`"stroke-width"`, never
  `strokeWidth`). All SVG attributes are supported, including reactive VanJS
  values; falsy prop values are filtered out by `FeatherIcon`.
- `vanjs-core` stays external (`deps.neverBundle`) as a peer dependency. The
  UMD build maps it to the `van` global. Comments are stripped at build time
  by `vite-plugin-strip-comments`: ESM keeps JSDoc, UMD strips all comments.
- Preserve the public exports, per-icon subpaths, `browser` UMD entry, and
  icon component signatures unless a specification explicitly approves a
  breaking change. Update `README.md`, `AGENTS.md`, and `llms.txt` when
  consumer-facing behavior or usage changes.

## Testing

Import test APIs from `vite-plus/test`. The suite runs in happy-dom via the
`// @vitest-environment happy-dom` annotation in `src/index.test.ts`; Vitest
and coverage (Istanbul) are provided by Vite+ and configured in
`vite.config.ts`, so neither `vitest` nor `@vitest/browser` is a direct
dependency. `happy-dom` is a devDependency for the test environment.

Every export is exercised by iterating `src/index.ts`; cover new icons and
props behavior there or in new tests, and add regression coverage for every
bug fix. Run `vp check` and `vp test` for source or test changes. Also run
`vp pack` when changing package entry points, build configuration,
declarations, or public exports. Run `vpr build:docs` when changing the demo.
Use `vp check --continue-on-error` when collecting multiple independent
diagnostics.

## Boundaries

- Always preserve unrelated and uncommitted user work.
- Always add regression tests for correctness fixes.
- Ask before adding dependencies, changing public API compatibility, altering
  package exports, or making broad architectural changes.
- Never commit secrets or edit `node_modules/`, `coverage/`, `dist/`, or
  `docs/` by hand. `dist/` and `docs/` are generated (and tracked); rebuild
  them with `vp pack` and `vpr build:docs`.
- Never remove or weaken failing tests merely to make validation pass.
- Do not modify the generated Vite+ section by hand; `vp config` owns the
  content between its markers. Keep project-specific guidance outside them.
- `experiments/` is gitignored scratch space. Do not format, lint, or rely on
  it for library work, except when regenerating icons.

## Publish Check

Before publishing or tagging a release, verify all of the following:

- **No `istanbul ignore` comments in dist:** Grep `dist/` for `istanbul ignore`
  comments. Instrumented coverage scaffolding must not ship to consumers.
- **README.md, AGENTS.md, and llms.txt are current:** Public API changes, new
  icons, or renamed exports must be reflected in all three.
- **package.json version and dependencies:** Confirm `package.json` version was
  bumped and that `devDependencies` contain only intended packages. Vitest is
  provided by Vite+ via `vite-plus/test`; direct `vitest`, `tsdown`, `tsup`,
  and Deno tooling are not project dependencies.
- **All tests pass:** `vp test` passes (288 tests: one per icon plus the
  reactive-props test).
- **CI workflows are up to date:** `.github/workflows/ci.yml` matches the
  project tooling. Vite+ is installed via `voidzero-dev/setup-vp`, `vp check`,
  `vp test`, and `vp pack` are used, and the demo build (`vpr build:docs`) is
  verified. Playwright install/usage appears in CI only if a Playwright test
  dependency is a direct dependency in `package.json`; it must not be
  installed otherwise.
- **No Deno tooling:** No `deno fmt`, `deno lint`, `deno test`, or
  `denoland/setup-deno` references remain outside `experiments/`.
- **README.md installation section:** Install commands are listed in this exact
  order: `npm install`, `pnpm add`, `bun add`, `vp add`.
- **Banner placement:** Only the UMD format gets a comment banner (the
  `miniBanner` in the `pack` options in `vite.config.ts`), with the current
  package version. ESM carries no banner. Coverage comments are blanked by
  the `stripCoverageComments` pack plugin; grep `dist/` to confirm none ship.
- **Build and smoke test:** `vp pack` succeeds, ESM root and per-icon entries
  import in Node.js, and the UMD build loads with a global `van`. Rebuild
  `dist/` (and `docs/` via `vpr build:docs` when the demo changed) and commit
  the regenerated output.

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
