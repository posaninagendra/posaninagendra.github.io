#!/usr/bin/env node
/**
 * Generates a new bud preview code and the SHA-256 hash the site checks.
 *
 * The raw code is only ever printed here and lives in the link you share.
 * The site (and this repo) receives only the hash, via
 * NEXT_PUBLIC_BUD_ACCESS_HASH — locally in .env.local, and on deploy as the
 * GitHub Actions secret BUD_ACCESS_HASH.
 *
 * Run: npm run bud:code
 */
import { createHash, randomBytes } from "node:crypto";

const code = randomBytes(16).toString("hex");
const hash = createHash("sha256")
  .update(`bud-access:${code}`)
  .digest("hex");
const base = (process.env.BUD_BASE_URL ?? "https://posaninagendra.github.io").replace(
  /\/$/,
  "",
);

console.log(`
bud preview access generated

  Code:        ${code}

  Local link:  http://localhost:3000/bud/?code=${code}
  Public link: ${base}/bud/?code=${code}

  For a local production build, add to .env.local:

    NEXT_PUBLIC_BUD_ACCESS_HASH=${hash}

  For GitHub Pages, add a repository secret named BUD_ACCESS_HASH:

    ${hash}

  Only the hash is compiled into the site. Keep the code private.
`);
