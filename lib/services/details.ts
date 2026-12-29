import { z } from "zod";

/*
 * services.details için türe göre şemalar. strictObject: tanımsız alan (ör. kurtarma anahtarı) reddedilir.
 * Alanların hepsi isteğe bağlıdır; kayıtlar elle girilir.
 */

const text = z.string().trim().min(1).max(200).optional();
const count = z.number().int().positive().optional();

const license = z.strictObject({ product: text, licenseKey: text, seats: count });
const host = z.strictObject({
  hostname: text,
  ipAddress: text,
  provider: text,
  cpuCores: count,
  ramGb: count,
  diskGb: count,
});

export const serviceDetailSchemas = {
  akinsoft_lisans: license,
  acronis_lisans: license,
  keepsycloud_yedek: z.strictObject({ device: text, quotaGb: count }),
  sunucu: host,
  svps: host,
  bakim: z.strictObject({}),
} as const;

export type ServiceType = keyof typeof serviceDetailSchemas;

export function parseServiceDetails<T extends ServiceType>(type: T, input: unknown) {
  return serviceDetailSchemas[type].parse(input) as z.infer<(typeof serviceDetailSchemas)[T]>;
}
