import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import express from "express";

const ASSETS_DIR = "public";

export const assetUrl = (name: string) => {
  const version = createHash("sha256")
    .update(readFileSync(`${ASSETS_DIR}/${name}`))
    .digest("hex")
    .slice(0, 8);

  return `/assets/${name}?v=${version}`;
};

export const serveAssets = express.static(ASSETS_DIR, { index: false, immutable: true, maxAge: "1y" });
