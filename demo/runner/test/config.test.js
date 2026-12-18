import { test } from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "../src/config.js";

test("agent emails can come from named env vars when the config leaves them out", () => {
  const before = { ...process.env };
  try {
    process.env.RUNNER_CONFIG_JSON = JSON.stringify({ agents: {
      atlas: { bitbucketEmailEnv: "T_ATLAS_EMAIL", atlassianEmailEnv: "T_ATLAS_EMAIL", bitbucketTokenEnv: "T_TOKEN" },
      brook: { bitbucketEmail: "literal@example.com", bitbucketEmailEnv: "T_ATLAS_EMAIL" },
    } });
    process.env.T_ATLAS_EMAIL = "atlas@example.com";
    process.env.T_TOKEN = "tok";
    const cfg = loadConfig();
    assert.equal(cfg.agents.atlas.bitbucket.email, "atlas@example.com");
    assert.equal(cfg.agents.atlas.confluence.email, "atlas@example.com");
    assert.equal(cfg.agents.atlas.bitbucket.token, "tok");
    assert.equal(cfg.agents.brook.bitbucket.email, "literal@example.com");   // a literal email wins
  } finally {
    for (const k of Object.keys(process.env)) if (!(k in before)) delete process.env[k];
    Object.assign(process.env, before);
  }
});
