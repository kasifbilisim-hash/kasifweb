import assert from "node:assert/strict";
import { test } from "node:test";
import { planBackfill, type BackfillCompany } from "../lib/customers/backfill-plan";
import { canRevealRecoveryKey, hasPermission } from "../lib/permissions";
import { parseServiceDetails } from "../lib/services/details";
import { maintenanceTerm } from "../lib/services/maintenance";

test("yönetici her şeye yetkili; müşteri ve bilinmeyen rol hiçbirine", () => {
  assert.ok(hasPermission("admin", [], "services", "delete"));
  const grants = [{ module: "services", action: "view" }];
  for (const role of ["customer", "", null, undefined, "root"]) {
    assert.equal(hasPermission(role, grants, "services", "view"), false, String(role));
  }
});

test("personel varsayılan olarak yetkisiz; izin modül ve işleme özel", () => {
  assert.equal(hasPermission("staff", [], "customers", "view"), false);
  const grants = [{ module: "customers", action: "view" }];
  assert.ok(hasPermission("staff", grants, "customers", "view"));
  assert.equal(hasPermission("staff", grants, "customers", "update"), false);
  assert.equal(hasPermission("staff", grants, "services", "view"), false);
  // tanımsız işlem yöneticiye de verilmez
  assert.equal(hasPermission("admin", [], "customers", "reveal_secret" as "view"), false);
});

test("kurtarma anahtarı: sahibi, yönetici ya da açıkça yetkili personel", () => {
  assert.ok(canRevealRecoveryKey("customer", [], true));
  assert.ok(canRevealRecoveryKey("admin", [], false));
  assert.equal(canRevealRecoveryKey("customer", [], false), false);
  assert.equal(canRevealRecoveryKey("staff", [{ module: "services", action: "view" }], false), false);
  assert.ok(canRevealRecoveryKey("staff", [{ module: "services", action: "reveal_secret" }], false));
});

test("hizmet ayrıntıları tanımsız alanı reddeder", () => {
  assert.deepEqual(parseServiceDetails("svps", { ramGb: 4 }), { ramGb: 4 });
  assert.throws(() => parseServiceDetails("keepsycloud_yedek", { recoveryKey: "x" }));
});

test("bakım dönemi 12 aydır", () => {
  assert.equal(maintenanceTerm(new Date("2028-02-29T10:00:00Z")).endsAt.toISOString(), "2029-02-28T10:00:00.000Z");
});

test("geri doldurma: bağlı firmalar atlanır, aynı vergi no birleştirilmez", () => {
  const company = (id: string): BackfillCompany => ({
    id, userId: `u-${id}`, legalName: id, taxOffice: "x", taxNumber: "123", address: "x", city: "x", contactName: "x", contactPhone: "x",
  });
  const plan = planBackfill([company("a"), company("b")], new Set(["a"]));
  assert.deepEqual(plan.pending.map((p) => p.companyId), ["b"]);
  assert.deepEqual(plan.possibleDuplicates, [["a", "b"]]);
});
