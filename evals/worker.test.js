// evals/worker.test.js
// Code evals for the Must-be rows in context/FEATURES.md.
// Each test name starts with the row ID it proves.
//
// These run the real Worker code (worker/src/index.js) against a small
// in-memory stand-in for D1, so `npm test` never writes to the live database
// (which would also inflate the DECISION-001 outcome count).
//
// Not covered here, checked by hand in FEATURES.md instead:
//   F-01d (page message when the server is unreachable) and F-02b (photo
//   resizing) both happen in the browser, not in the Worker.

import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/src/index.js";

// A tiny fake of the two D1 calls the Worker uses: INSERT ... run() and SELECT ... all().
function fakeDB() {
  const rows = [];
  return {
    rows,
    prepare(sql) {
      let args = [];
      return {
        bind(...values) { args = values; return this; },
        async run() {
          if (!sql.startsWith("INSERT INTO entries")) throw new Error("unexpected SQL: " + sql);
          const [text, category, spot_name, photo] = args;
          rows.push({ id: rows.length + 1, text, category, spot_name, photo, created_at: "2026-12-02 12:00:00" });
          return { meta: { last_row_id: rows.length } };
        },
        async all() {
          if (!sql.startsWith("SELECT")) throw new Error("unexpected SQL: " + sql);
          return { results: [...rows].sort((a, b) => a.id - b.id) };
        },
      };
    },
  };
}

const PHOTO = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ==";
const valid = { text: "Best croissants in Paris", category: "Food", spotName: "Cafe de Flore", photo: PHOTO };

function post(env, body) {
  return worker.fetch(new Request("https://travlr.test/entries", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  }), env);
}

function getAll(env) {
  return worker.fetch(new Request("https://travlr.test/entries"), env);
}

test("F-01a: returns all entries in creation order", async () => {
  const env = { DB: fakeDB() };
  await post(env, { ...valid, text: "first" });
  await post(env, { ...valid, text: "second" });
  await post(env, { ...valid, text: "third" });
  const res = await getAll(env);
  assert.equal(res.status, 200);
  const entries = await res.json();
  assert.deepEqual(entries.map((e) => e.text), ["first", "second", "third"]);
});

test("F-01b: a valid entry is stored and confirmed with its id", async () => {
  const env = { DB: fakeDB() };
  const res = await post(env, valid);
  assert.equal(res.status, 201);
  assert.deepEqual(await res.json(), { id: 1 });
  assert.equal(env.DB.rows.length, 1);
});

test("F-01c: missing review text is rejected with a reason", async () => {
  const env = { DB: fakeDB() };
  const res = await post(env, { ...valid, text: undefined });
  assert.equal(res.status, 400);
  assert.match(await res.text(), /text must not be empty/);
  assert.equal(env.DB.rows.length, 0);
});

test("F-01e: whitespace-only review text is rejected with a reason", async () => {
  const env = { DB: fakeDB() };
  const res = await post(env, { ...valid, text: "    " });
  assert.equal(res.status, 400);
  assert.match(await res.text(), /text must not be empty/);
  assert.equal(env.DB.rows.length, 0);
});

test("F-02a: photo and spot name are stored and returned with the review", async () => {
  const env = { DB: fakeDB() };
  await post(env, valid);
  const [entry] = await (await getAll(env)).json();
  assert.equal(entry.spot_name, "Cafe de Flore");
  assert.equal(entry.photo, PHOTO);
});

test("F-02a: each photo stays matched to its own review (HW4 mismatch bug)", async () => {
  const env = { DB: fakeDB() };
  const photoA = "data:image/jpeg;base64,AAAA";
  const photoB = "data:image/jpeg;base64,BBBB";
  await post(env, { ...valid, text: "review A", spotName: "Spot A", photo: photoA });
  await post(env, { ...valid, text: "review B", spotName: "Spot B", photo: photoB });
  const entries = await (await getAll(env)).json();
  const a = entries.find((e) => e.text === "review A");
  const b = entries.find((e) => e.text === "review B");
  assert.equal(a.photo, photoA);
  assert.equal(a.spot_name, "Spot A");
  assert.equal(b.photo, photoB);
  assert.equal(b.spot_name, "Spot B");
});

test("F-02c: a missing spot name is rejected with a reason", async () => {
  const env = { DB: fakeDB() };
  const res = await post(env, { ...valid, spotName: "   " });
  assert.equal(res.status, 400);
  assert.match(await res.text(), /spot name must not be empty/);
  assert.equal(env.DB.rows.length, 0);
});

test("F-02d: a file that is not an image is rejected", async () => {
  const env = { DB: fakeDB() };
  const res = await post(env, { ...valid, photo: "data:application/pdf;base64,JVBERi0=" });
  assert.equal(res.status, 400);
  assert.match(await res.text(), /photo must be an image/);
  assert.equal(env.DB.rows.length, 0);
});

test("F-02e: a photo too large to store is rejected and asks for a smaller one", async () => {
  const env = { DB: fakeDB() };
  const tooBig = "data:image/jpeg;base64," + "A".repeat(1400001);
  const res = await post(env, { ...valid, photo: tooBig });
  assert.equal(res.status, 400);
  assert.match(await res.text(), /too large/);
  assert.equal(env.DB.rows.length, 0);
});

test("F-03d: a category outside the allowed set is rejected, naming the allowed ones", async () => {
  const env = { DB: fakeDB() };
  const res = await post(env, { ...valid, category: "Shopping" });
  assert.equal(res.status, 400);
  assert.match(await res.text(), /Food, Landmark, Views, Activity/);
  assert.equal(env.DB.rows.length, 0);
});

test("F-03b: the category is stored with its review", async () => {
  const env = { DB: fakeDB() };
  await post(env, { ...valid, category: "Views" });
  const [entry] = await (await getAll(env)).json();
  assert.equal(entry.category, "Views");
});