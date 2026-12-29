import assert from "node:assert/strict";
import { createPublicKey, verify } from "node:crypto";
import { test } from "node:test";
import { addDays, checkSchema, customerSchema, daysLeft, licenseStatus, newSerial, nextIssued, publicKeyHex, renewedEnd, SERIAL, signLicense, termsSchema, todayTR, yearEnd, type Payload } from "../lib/finora/license";
import { getRelease } from "../lib/finora/release";

const SEED = "11".repeat(32);
const payload: Payload = {
  serial: "KF-0011223344556677", firm: "Örnek Şirketi", plan: "Profesyonel", issued: 1800000000, start: "2026-12-29", end: "2027-12-28",
  devices: ["ABCD-EFGH-2345-6723"], users: 5, firms: 3, ai: 100, modules: ["uyari", "ai"], stop: "",
};

test("belge açık anahtarla doğrulanır, değişen belge doğrulanmaz", () => {
  const [prefix, body, signature] = signLicense(payload, SEED).split(".");
  const key = createPublicKey({ key: Buffer.concat([Buffer.from("302a300506032b6570032100", "hex"), Buffer.from(publicKeyHex(SEED), "hex")]), format: "der", type: "spki" });
  const check = (b: string) => verify(null, Buffer.from(`${prefix}.${b}`), key, Buffer.from(signature, "base64url"));
  assert.equal(prefix, "FNR1");
  assert.ok(check(body));
  assert.equal(check(Buffer.from(JSON.stringify({ ...payload, users: 50 })).toString("base64url")), false);
  assert.deepEqual(JSON.parse(Buffer.from(body, "base64url").toString("utf8")), payload);
});

test("anahtar yoksa ya da bozuksa imzalanmaz", () => {
  for (const seed of [undefined, "", "abc"]) assert.throws(() => signLicense(payload, seed), /FINORA_LICENSE_SEED/);
});

test("süre 12 aydır, yenilemede kalan gün yanmaz", () => {
  assert.equal(yearEnd("2026-12-29"), "2027-12-28");
  assert.equal(yearEnd("2026-03-01"), "2027-02-28");
  assert.equal(yearEnd("2028-02-29"), "2029-02-27");
  assert.equal(renewedEnd("2027-12-28", "2027-12-01"), "2028-12-28");
  assert.equal(renewedEnd("2027-12-28", "2028-03-10"), "2029-03-09");
  assert.equal(todayTR(new Date("2026-12-29T22:30:00Z")), "2026-12-30");
  assert.equal(daysLeft("2027-01-02", "2026-12-30"), 3);
});

test("durum: uyarı, 15 gün ek süre, bitiş, askı", () => {
  const at = (n: number, stop = "") => licenseStatus({ endsOn: addDays("2027-01-10", n), stop }, "2027-01-10").key;
  assert.deepEqual([31, 30, 0, -1, -15, -16].map((n) => at(n)), ["active", "soon", "soon", "grace", "grace", "ended"]);
  assert.equal(at(100, "aski"), "aski");
  assert.equal(at(-100, "iptal"), "iptal");
});

test("belge zamanı saat geri kalsa da artar; seri numarası biçimli", () => {
  assert.equal(nextIssued(2_000_000_000, 1_000), 2_000_000_001);
  assert.match(newSerial(), SERIAL);
  assert.notEqual(newSerial(), newSerial());
});

test("koşul ve müşteri doğrulaması", () => {
  const base = { plan: "Profesyonel", users: "5", firms: "3", deviceLimit: "1", ai: "0", modules: ["ai"], devices: " abcd-efgh-2345-6723 " };
  assert.deepEqual(termsSchema.parse(base).devices, ["ABCD-EFGH-2345-6723"]);
  for (const bad of [{ plan: "toString" }, { users: "0" }, { ai: "-1" }, { modules: ["x"] }, { devices: "" }, { devices: "ABCD" }, { devices: "ABCD-EFGH-2345-6723\nABCD-EFGH-2345-6724" }]) {
    assert.equal(termsSchema.safeParse({ ...base, ...bad }).success, false, JSON.stringify(bad));
  }
  const empty = { contactName: "", contactPhone: "", email: "", city: "", taxOffice: "", taxNumber: "", notes: "" };
  assert.equal(customerSchema.parse({ name: "Örnek", ...empty }).email, null);
  assert.equal(customerSchema.safeParse({ name: "Örnek", ...empty, email: "x" }).success, false);
});

test("denetim isteği yalnızca beklenen biçimi kabul eder", () => {
  const ok = { serial: payload.serial, device: payload.devices[0], version: "0.1.0" };
  assert.ok(checkSchema.safeParse(ok).success);
  assert.ok(checkSchema.safeParse({ ...ok, serial: "KF-0011AABB" }).success); // masaüstü panelinin verdiği seri
  assert.equal(checkSchema.safeParse({ ...ok, serial: "' or 1=1" }).success, false);
  assert.equal(checkSchema.safeParse({ ...ok, version: "a b" }).success, false);
});

test("indirme bilgisi eksik ya da https değilse yayımlanmaz", () => {
  const set = (v: string, u: string, s: string) => Object.assign(process.env, { FINORA_VERSION: v, FINORA_DOWNLOAD_URL: u, FINORA_SHA256: s });
  set("", "", "");
  assert.equal(getRelease(), null);
  set("0.1.0", "http://x/y.exe", "a".repeat(64));
  assert.equal(getRelease(), null);
  set("0.1.0", "https://x/y.exe", "A".repeat(64));
  assert.equal(getRelease()?.sha256, "a".repeat(64));
});
