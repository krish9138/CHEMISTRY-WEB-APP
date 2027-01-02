import { bindings, defineConfig, defineWorker } from "cf/config";
import * as entrypoint from "./src/worker.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: defineWorker({
    name: "sh1222-chemistry",
    entrypoint,
    compatibilityDate: "2026-12-17",
    workersDev: true,
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
      // Security critical: EVERY request (index.html, data/*.js, downloads/*.apk, etc.)
      // passes through src/worker.ts BEFORE any static asset can be returned.
      runWorkerFirst: true,
    },
    env: {
      ASSETS: bindings.assets(),
    },
    observability: {
      enabled: true,
      logs: {
        enabled: true,
        invocationLogs: true,
      },
      traces: {
        enabled: true,
      },
    },
  }),
});
