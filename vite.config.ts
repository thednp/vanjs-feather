import { resolve } from "node:path";
import { defineConfig, type Rolldown } from "vite-plus";
import pkg from "./package.json" with { type: "json" };

const NAME = "VanJSFeather";

const year = new Date().getFullYear();
const miniBanner = `/*! vanjs-feather $package v${pkg.version} | ${pkg.author} © ${year} | ${pkg.license}-License */`;
const ignorePatterns = ["dist/**", "docs/**", "coverage/**", "demo/dist/**", "experiments/**"];
const stripCoverageComments: Rolldown.Plugin = {
  name: "strip-coverage-comments",
  renderChunk(code) {
    const stripped = code.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, (comment) => {
      if (!/(?:istanbul|c8)\s+ignore|__coverage__|\bcov_[a-z0-9_]+\b/i.test(comment)) {
        return comment;
      }
      return comment.replace(/[^\r\n]/g, " ");
    });

    return {
      code: stripped,
      map: null,
    };
  },
};

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ignorePatterns,
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    ignorePatterns,
    options: { typeAware: true, typeCheck: true },
  },
  test: {
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "istanbul",
      reporter: ["html", "text", "lcov"],
      enabled: true,
      include: ["src/**/*"],
      exclude: ["src/**/*.test.ts"],
    },
  },
  base: "./",
  resolve: {
    alias: {
      "~": resolve(__dirname, "src"),
    },
  },
  pack: [
    {
      // ESM
      entry: {
        index: resolve(__dirname, "src/index.ts"),
        "*": "src/icons/*.ts",
      },
      target: "esnext",
      platform: "neutral",
      exports: true,
      format: ["esm"],
      dts: true,
      clean: true,
      sourcemap: true,
      globalName: NAME,
      plugins: [stripCoverageComments],
      deps: {
        neverBundle: ["vanjs-core"],
      },
    },
    {
      // UMD
      entry: {
        index: resolve(__dirname, "src/index.ts"),
      },
      platform: "browser",
      target: "esnext",
      format: ["umd"],
      sourcemap: true,
      banner: miniBanner.replace("$package", "UMD"),
      globalName: NAME,
      plugins: [stripCoverageComments],
      outputOptions: {
        globals: {
          "vanjs-core": "van",
        },
      },
      deps: {
        neverBundle: ["vanjs-core"],
      },
    },
  ],
});
