/**
 * inventory.js — Netlify Function (server-side)
 * Endpoint: GET /.netlify/functions/inventory
 *
 * Returns the current shop inventory as JSON.
 *
 * DATA SOURCE — today vs later:
 * Today it reads the static seed file (lib/seed-data.json).
 * Later it will read Netlify Blobs so stock can mutate
 * (README: "Stock decrements after a demo order").
 * The endpoint URL stays the same, so the frontend won't change.
 *
 * WHY `import` FOR A JSON FILE:
 * Netlify bundles functions with esbuild, which inlines the JSON
 * at build time. Don't run this file with bare `node` — in plain
 * Node, JSON imports need extra syntax; the bundler spares us that.
 *
 * READ-ONLY. Decrement/reset will be separate functions
 * built on lib/store.js.
 */

import seed from "./lib/seed-data.json";

export const handler = async () => {
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(seed),
  };
};