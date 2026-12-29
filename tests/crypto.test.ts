import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { test } from "node:test";
import { decryptSecret, encryptSecret } from "../lib/crypto";

process.env.SERVICE_SECRETS_KEY = randomBytes(32).toString("base64");

test("şifrele ve aç; her seferinde farklı çıktı, düz metin görünmez", () => {
  const plain = "KURTARMA-ığüş-1234";
  const a = encryptSecret(plain, "s1");
  assert.notEqual(a, encryptSecret(plain, "s1"));
  assert.ok(!a.includes("KURTARMA"));
  assert.equal(decryptSecret(a, "s1"), plain);
});

test("başka bağlam, kurcalanmış veri, kısa etiket ve başka anahtar reddedilir", () => {
  const a = encryptSecret("gizli", "s1");
  assert.throws(() => decryptSecret(a, "s2"));

  const [v, iv, tag, data] = a.split(".");
  const flipped = Buffer.from(data, "base64url");
  flipped[0] ^= 1;
  assert.throws(() => decryptSecret([v, iv, tag, flipped.toString("base64url")].join("."), "s1"));
  const short = Buffer.from(tag, "base64url").subarray(0, 4).toString("base64url");
  assert.throws(() => decryptSecret([v, iv, short, data].join("."), "s1"));
  assert.throws(() => decryptSecret("duz-metin", "s1"));

  const original = process.env.SERVICE_SECRETS_KEY;
  process.env.SERVICE_SECRETS_KEY = randomBytes(32).toString("base64");
  assert.throws(() => decryptSecret(a, "s1"));
  process.env.SERVICE_SECRETS_KEY = original;
});

test("anahtar yoksa ya da yanlış uzunluktaysa hata verir", () => {
  const original = process.env.SERVICE_SECRETS_KEY;
  for (const bad of ["", "kisa"]) {
    process.env.SERVICE_SECRETS_KEY = bad;
    assert.throws(() => encryptSecret("x", "s1"), /SERVICE_SECRETS_KEY/);
  }
  process.env.SERVICE_SECRETS_KEY = original;
});
