import assert from "node:assert/strict";
import test from "node:test";
import { getLocalStorageKey, mergeLocalEntries } from "../lib/local-data.ts";

test("local data keys separate stores and account owners", () => {
  assert.equal(getLocalStorageKey("pain_entries", "user-a"), "smart-swim-health:pain_entries:user-a");
  assert.notEqual(getLocalStorageKey("pain_entries", "user-a"), getLocalStorageKey("recovery_entries", "user-a"));
  assert.notEqual(getLocalStorageKey("pain_entries", "user-a"), getLocalStorageKey("pain_entries", "user-b"));
});

test("local data merge keeps remote entries first and removes duplicate ids", () => {
  const remote = [{ id: "shared", value: "server" }, { id: "remote", value: "only server" }];
  const local = [{ id: "shared", value: "stale local" }, { id: "offline", value: "only device" }];
  assert.deepEqual(mergeLocalEntries(remote, local), [
    { id: "shared", value: "server" },
    { id: "remote", value: "only server" },
    { id: "offline", value: "only device" }
  ]);
});
