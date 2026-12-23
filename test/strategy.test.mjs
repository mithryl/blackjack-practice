import test from "node:test";
import assert from "node:assert/strict";
import { createShoe, getCorrectAction, getPrimaryAction, hiLoValue } from "../src/data/strategy.ts";

test("each deck contributes 52 cards and the complete shoe balances", () => {
  const shoe = createShoe(6);
  assert.equal(shoe.length, 312);
  assert.equal(shoe.reduce((n, card) => n + hiLoValue(card.rank), 0), 0);
  const counts = new Map();
  for (const card of shoe) {
    const key = card.suit + card.rank;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  assert.equal(counts.size, 52);
  assert.ok([...counts.values()].every(n => n === 6));
});

test("pair decisions take precedence over totals", () => {
  assert.equal(getCorrectAction(16, false, true, 8, 6), "P");
  assert.equal(getCorrectAction(16, false, false, null, 6), "S");
  assert.equal(getCorrectAction(11, false, false, null, 6), "D");
});

test("surrender fallback is explicit", () => {
  assert.equal(getPrimaryAction("Rh", true), "surrender");
  assert.equal(getPrimaryAction("Rh", false), "hit");
});
