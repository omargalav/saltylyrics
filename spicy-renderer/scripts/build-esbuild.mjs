/*
 * Alternativa a `vite build` cuando no hay vite instalado (p. ej. sin acceso a npm): compila con esbuild
 * y deja la misma salida en dist/ (spicy-renderer.js IIFE con window.SpicyRenderer, spicy-renderer.css y
 * assets/). Luego ejecuta `node scripts/stamp.mjs` para actualizar el ?v= de ../index.html.
 *
 * Uso: node scripts/build-esbuild.mjs [ruta/a/esbuild]
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const esbuild = process.argv[2] ?? resolve(root, "node_modules/.bin/esbuild");
if (!existsSync(esbuild)) { console.error(`No encuentro esbuild en ${esbuild}`); process.exit(1); }

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
execFileSync(esbuild, [
  "src/index.ts", "--bundle", "--format=iife", "--global-name=SpicyRenderer", "--target=es2020", "--minify",
  `--outfile=${resolve(dist, "spicy-renderer.js")}`, "--external:/assets/*",
], { cwd: root, stdio: "inherit" });
// fonts.css referencia las fuentes como /assets/…; con la salida en dist/ deben ser relativas al propio CSS
const cssPath = resolve(dist, "spicy-renderer.css");
writeFileSync(cssPath, readFileSync(cssPath, "utf8").replaceAll("url(/assets/", "url(./assets/"));
cpSync(resolve(root, "public/assets"), resolve(dist, "assets"), { recursive: true });
console.log("build-esbuild: dist/ listo");
