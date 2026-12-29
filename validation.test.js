const { test } = require("node:test");
const assert = require("node:assert");
const validateName = require("./validation");

test("should accept a valid name", () => {
  assert.strictEqual(validateName("Dera ux"), true);
});

test("should reject an empty name", () => {
  assert.strictEqual(validateName(""), false);
});
