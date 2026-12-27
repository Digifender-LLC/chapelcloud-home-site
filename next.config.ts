import { spawnSync } from "node:child_process";
import type { NextConfig } from "next";

// OpenNext can render a page again in the Worker, without the build environment.
// Freeze the validated public revision in the bundle for both render paths.
const revision = process.env.WORKERS_CI_COMMIT_SHA ||
  spawnSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).stdout?.trim();
const release = revision && /^[a-f0-9]{40}$/.test(revision) ? revision : "";
if (process.env.WORKERS_CI && !release) {
  throw new Error("Missing or invalid website release revision");
}

const nextConfig: NextConfig = {
  env: { CHAPEL_RELEASE: release },
};

export default nextConfig;

// Enable calling `getCloudflareContext()` in `next dev` only.
// Calling during `next build` can hang/fail under some environments (EPIPE from wrangler proxy).
// See https://opennext.js.org/cloudflare/bindings#local-access-to-bindings.
if (process.argv.includes("dev")) {
  import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
}
