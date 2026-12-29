import { createPrivateKey, createPublicKey, randomBytes, sign } from "node:crypto";
import { z } from "zod";
import { MODULES, PLANS, type ModuleKey } from "./plans";

/*
 * Finora lisans belgesi: FNR1.<yük>.<imza>, base64url. Program (src/finora/security/license.py) yalnızca açık anahtarı
 * bilir ve aynı biçimi doğrular; alan adları iki tarafta aynı kalmalıdır.
 */

const ALL = Object.keys(MODULES) as ModuleKey[];

export const STOPS = { aski: "Askıda", iptal: "İptal" } as const;
export const GRACE_DAYS = 15;
export const DEVICE = /^[A-Z2-7]{4}(-[A-Z2-7]{4}){3}$/;
export const SERIAL = /^KF-[0-9A-F]{8,16}$/;

export type Payload = {
  serial: string;
  firm: string;
  plan: string;
  issued: number;
  start: string;
  end: string;
  devices: string[];
  users: number;
  firms: number;
  ai: number;
  modules: string[];
  stop: "" | "aski" | "iptal";
};

const PKCS8 = Buffer.from("302e020100300506032b657004220420", "hex");

function privateKey(seedHex: string | undefined) {
  if (!seedHex || !/^[0-9a-f]{64}$/i.test(seedHex)) throw new Error("FINORA_LICENSE_SEED tanımlı değil ya da 32 baytlık hex değil.");
  return createPrivateKey({ key: Buffer.concat([PKCS8, Buffer.from(seedHex, "hex")]), format: "der", type: "pkcs8" });
}

export function publicKeyHex(seedHex: string | undefined): string {
  return createPublicKey(privateKey(seedHex)).export({ format: "der", type: "spki" }).subarray(-32).toString("hex");
}

export function signLicense(payload: Payload, seedHex: string | undefined): string {
  const body = `FNR1.${Buffer.from(JSON.stringify(payload), "utf8").toString("base64url")}`;
  return `${body}.${sign(null, Buffer.from(body), privateKey(seedHex)).toString("base64url")}`;
}

export const newSerial = () => `KF-${randomBytes(8).toString("hex").toUpperCase()}`;

/** Belge zamanı her zaman artar; program yalnızca daha yeni belgeyi kabul eder. */
export const nextIssued = (last: number, now = Date.now()) => Math.max(Math.floor(now / 1000), last + 1);

/** Bugünün Türkiye'deki takvim günü. */
export const todayTR = (now = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(now);

export function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export const daysLeft = (end: string, today: string) => Math.round((Date.parse(end) - Date.parse(today)) / 86400000);

/** Başlangıçtan 12 ay sonraki günün bir öncesi (01.03.2026 -> 28.02.2027). */
export function yearEnd(start: string): string {
  const [y, m, d] = start.split("-").map(Number);
  const last = new Date(Date.UTC(y + 1, m, 0)).getUTCDate();
  return addDays(`${y + 1}-${String(m).padStart(2, "0")}-${String(Math.min(d, last)).padStart(2, "0")}`, -1);
}

/** Yenilemede kalan süre yanmaz: 12 ay, bitişin ertesi gününden (geçmişse bugünden) sayılır. */
export function renewedEnd(end: string, today: string): string {
  const next = addDays(end, 1);
  return yearEnd(next > today ? next : today);
}

const limit = (min: number, max: number, name: string) =>
  z.string().trim().regex(/^\d{1,4}$/, `${name} tam sayı olmalı.`).transform(Number).refine((n) => n >= min && n <= max, `${name} ${min} ile ${max} arasında olmalı.`);

export const termsSchema = z
  .object({
    plan: z.string().refine((p) => Object.hasOwn(PLANS, p), "Paket seçin."),
    users: limit(1, 500, "Kullanıcı sayısı"),
    firms: limit(1, 100, "Firma sayısı"),
    deviceLimit: limit(1, 100, "Cihaz sayısı"),
    ai: limit(0, 9999, "Günlük soru"),
    modules: z.array(z.enum(ALL as [ModuleKey, ...ModuleKey[]])),
    devices: z
      .string()
      .transform((v) => [...new Set(v.toUpperCase().split(/[\s,;]+/).filter(Boolean))])
      .refine((l) => l.length > 0, "En az bir cihaz kodu yazın.")
      .refine((l) => l.every((d) => DEVICE.test(d)), "Cihaz kodu XXXX-XXXX-XXXX-XXXX biçiminde olmalı."),
  })
  .refine((v) => v.devices.length <= v.deviceLimit, { path: ["devices"], message: "Cihaz kodu sayısı, cihaz sınırından fazla." });

export type Terms = z.output<typeof termsSchema>;

const optional = (max: number) => z.string().trim().max(max, `En fazla ${max} karakter olabilir.`).transform((v) => v || null);
export const customerSchema = z.object({
  name: z.string().trim().min(2, "Müşteri adını yazın.").max(200, "En fazla 200 karakter olabilir."),
  contactName: optional(120),
  contactPhone: optional(40),
  email: z.string().trim().max(200).refine((v) => v === "" || z.email().safeParse(v).success, "Geçerli bir e-posta yazın.").transform((v) => v || null),
  city: optional(80),
  taxOffice: optional(120),
  taxNumber: optional(20),
  notes: optional(3000),
});

export const checkSchema = z.object({
  serial: z.string().regex(SERIAL),
  device: z.string().regex(DEVICE),
  version: z.string().regex(/^[0-9A-Za-z.\-]{1,20}$/),
});

export type Status = { key: "active" | "soon" | "grace" | "ended" | "aski" | "iptal"; label: string };

export function licenseStatus(row: { endsOn: string; stop: string }, today: string): Status {
  if (row.stop === "aski" || row.stop === "iptal") return { key: row.stop, label: STOPS[row.stop] };
  const left = daysLeft(row.endsOn, today);
  if (left < -GRACE_DAYS) return { key: "ended", label: "Süresi doldu" };
  if (left < 0) return { key: "grace", label: GRACE_DAYS + left ? `Ek sürede, ${GRACE_DAYS + left} gün` : "Ek sürenin son günü" };
  return left <= 30 ? { key: "soon", label: left ? `${left} gün kaldı` : "Bugün bitiyor" } : { key: "active", label: "Etkin" };
}
