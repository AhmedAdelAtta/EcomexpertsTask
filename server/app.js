import express from "express";

import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import path from "node:path";

import { getBundleData } from "./bundleData.js";

const distPath = fileURLToPath(new URL("../dist/", import.meta.url));

export function createApp({ serveFrontend = true } = {}) {
  const app = express();

  app.disable("x-powered-by");

  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
    });
  });

  app.get("/api/bundle", async (req, res, next) => {
    try {
      const data = await getBundleData();

      res.set("Cache-Control", "no-store");

      res.json(data);
    } catch (error) {
      next(error);
    }
  });

  app.use("/api", (req, res) => {
    res.status(404).json({
      error: "API endpoint not found",
    });
  });

  if (serveFrontend && existsSync(path.join(distPath, "index.html"))) {
    app.use(express.static(distPath));

    app.get("/", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.use((req, res) => {
    res.status(404).json({
      error: "Resource not found",
    });
  });

  app.use((error, req, res, next) => {
    console.error(error);

    if (res.headersSent) {
      return next(error);
    }

    res.status(500).json({
      error: "Unable to load bundle data",
    });
  });

  return app;
}
