import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../../server/src/http/app";

describe("deployment smoke", () => {
  it("serves a healthy status and ships a container definition", async () => {
    // Covers PR-DEPLOY-CONTAINER.
    const res = await request(createApp()).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(existsSync(new URL("../../Dockerfile", import.meta.url))).toBe(true);
  });
});
