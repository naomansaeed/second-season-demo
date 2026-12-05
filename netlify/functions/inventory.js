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
 * WHY require() AND NOT fs:
 * Netlify bundles functions with esbuild; require() inlines the JSON
 * into the bundle, so it survives deployment without path tricks.
 *
 * READ-ONLY. Decrement/reset will be separate functions
 * built on lib/store.js.
 */

const seed = require("./lib/seed-data.json");

exports.handler = async () => {
  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(seed),
  };
};