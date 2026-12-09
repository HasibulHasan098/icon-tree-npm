/**
 * Browser / CDN build (esbuild).
 *
 * Emits, into ./dist-browser:
 *
 *   umd/icon-tree-animate.min.js   single-file IIFE, exposes window.IconTreeAnimate
 *   esm/index.js                   ESM entry, icons code-split into ./esm/chunks/*
 *
 * React is never bundled. Both formats read it from the global `React`
 * (window.React) so a single shared React instance is used and hooks work.
 * Load React before this library.
 *
 * The ESM build keeps the original lazy-loading: each icon is fetched from
 * ./chunks/ only when it is first rendered. That is the recommended format for
 * CDN use. The UMD build inlines every icon, so it is a single large file for
 * classic <script> users.
 *
 * Set BROWSER_DEV=1 to also emit an unminified UMD file for debugging.
 */
import * as esbuild from "esbuild";
import { rmSync } from "node:fs";

const outdir = "dist-browser";
const dev = process.env.BROWSER_DEV === "1";

// Map react / react-dom imports to browser globals for the standalone builds.
const reactGlobals = {
  name: "react-globals",
  setup(build) {
    build.onResolve({ filter: /^(react|react-dom)(\/.*)?$/ }, (args) => ({
      path: args.path,
      namespace: "react-global",
    }));
    build.onLoad({ filter: /.*/, namespace: "react-global" }, (args) => {
      const mod = args.path;
      let contents;
      if (mod === "react") {
        contents = "module.exports = window.React;";
      } else if (mod === "react-dom") {
        contents = "module.exports = window.ReactDOM;";
      } else if (mod === "react-dom/client") {
        contents = "module.exports = window.ReactDOMClient || window.ReactDOM || {};";
      } else {
        const key = mod.replace(/^react-dom\//, "");
        contents = `module.exports = (window.ReactDOM && window.ReactDOM[${JSON.stringify(key)}]) || (window.ReactDOM || {});`;
      }
      return { contents, loader: "js" };
    });
  },
};

const shared = {
  entryPoints: ["src/index.ts"],
  bundle: true,
  platform: "browser",
  target: ["es2020"],
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "info",
};

rmSync(outdir, { recursive: true, force: true });

// 1. Single-file IIFE for classic <script> usage.
await esbuild.build({
  ...shared,
  format: "iife",
  globalName: "IconTreeAnimate",
  plugins: [reactGlobals],
  minify: true,
  outfile: `${outdir}/umd/icon-tree-animate.min.js`,
});

if (dev) {
  await esbuild.build({
    ...shared,
    format: "iife",
    globalName: "IconTreeAnimate",
    plugins: [reactGlobals],
    outfile: `${outdir}/umd/icon-tree-animate.js`,
  });
}

// 2. ESM with code splitting so icons still lazy-load from the CDN.
await esbuild.build({
  ...shared,
  format: "esm",
  splitting: true,
  plugins: [reactGlobals],
  outdir: `${outdir}/esm`,
  chunkNames: "chunks/[name]-[hash]",
  entryNames: "[name]",
  assetNames: "assets/[name]-[hash]",
});

console.log("Browser build complete:", outdir, dev ? "(dev)" : "");
