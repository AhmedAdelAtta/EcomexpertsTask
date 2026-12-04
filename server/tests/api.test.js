import { describe, it } from "node:test";
import assert from "node:assert/strict";

import request from "supertest";

import { createApp } from "../app.js";

const app = createApp({
  serveFrontend: false,
});

describe("Bundle API", () => {
  it("returns a successful health check", async () => {
    const response = await request(app).get("/api/health").expect(200);

    assert.equal(response.body.status, "ok");
  });

  it("returns the complete bundle catalogue", async () => {
    const response = await request(app)
      .get("/api/bundle")
      .expect(200)
      .expect("Content-Type", /json/);

    assert.equal(response.body.version, 1);

    assert.equal(response.body.products.length, 9);

    assert.equal(response.body.steps.length, 4);

    assert.ok(response.body.initialBundle);
    assert.ok(response.body.settings);
  });

  it("returns valid product pricing", async () => {
    const response = await request(app).get("/api/bundle").expect(200);

    for (const product of response.body.products) {
      assert.ok(Number.isSafeInteger(product.price));

      assert.ok(product.price >= 0);
    }
  });

  it("returns the expected camera catalogue", async () => {
    const response = await request(app).get("/api/bundle").expect(200);

    const cameras = response.body.products.filter(
      (product) => product.stepId === "cameras",
    );

    assert.equal(cameras.length, 5);
  });

  it("includes the seeded initial configuration", async () => {
    const response = await request(app).get("/api/bundle").expect(200);

    assert.equal(response.body.initialBundle.activeStep, "cameras");

    assert.equal(response.body.initialBundle.quantities["cam-v4"].white, 1);
  });

  it("prevents stale catalogue caching", async () => {
    await request(app).get("/api/bundle").expect("Cache-Control", "no-store");
  });

  it("returns JSON for an unknown API route", async () => {
    const response = await request(app)
      .get("/api/unknown")
      .expect(404)
      .expect("Content-Type", /json/);

    assert.equal(response.body.error, "API endpoint not found");
  });

  it("does not expose unsupported write operations", async () => {
    await request(app)
      .post("/api/bundle")
      .send({
        products: [],
      })
      .expect(404);
  });
});
