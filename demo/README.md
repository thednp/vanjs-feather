## vite-starter-vanjs-ssr

A fully working vite starter template for [VanJS](https://vanjs.org) forked from
[template-ssr-vanilla-ts](https://github.com/bluwy/create-vite-extra/tree/master/template-ssr-vanilla-ts).

This demo is part of the vanjs-feather workspace: install dependencies from
the repository root with `vp install`.

**Features**:

- SSR server powered by express;
- SSG prerender script included;
- isomorphic render powered by
  [vite-plugin-vanjs](https://github.com/thednp/vite-plugin-vanjs).

### Install

Clone the repository from Github.

```bash
git clone https://github.com/thednp/vite-starter-vanjs-ssr.git my-project
cd my-project
```

Install dependencies with Vite+ (from the vanjs-feather repository root when
working on this demo):

```bash
vp install
```

### Development

Start the development server.

```bash
vp run dev
```

### Preview

Prerender the application and start the server.

```bash
vp run preview
```

### Build a Static Application

Prerender the application.

```bash
vp run generate
```

Start the application.

```bash
vp run start
```

### Build a Server-Side Rendering Application

Build the application.

```bash
vp run build
```

Start the application.

```bash
vp run start
```

### Other Notes

- you are expected to create pages in the `src/pages` folder in order for the
  prerenderer to work;
- for more information about SSR, it's highly recommanded to check the
  [Vite documentation](https://vite.dev/guide/ssr.html).

### License

Released under [MIT](LICENSE).
