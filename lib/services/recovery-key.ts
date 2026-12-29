import "server-only";
import { and, eq } from "drizzle-orm";
import { writeAudit } from "@/lib/audit";
import { decryptSecret, encryptSecret } from "@/lib/crypto";
import { db, schema } from "@/lib/db";
import { canRevealRecoveryKey, hasPermission } from "@/lib/permissions";

/*
 * KeepsyCloud kurtarma anahtarına tek erişim noktası. actorUserId her zaman oturumdan alınır.
 * Rol ve izinler burada veritabanından okunur. Anahtar loglara ve audit ayrıntılarına yazılmaz.
 */

const context = (serviceId: string) => `keepsy-recovery-key:${serviceId}`;

async function loadActor(userId: string) {
  const [actor] = await db.select({ role: schema.user.role }).from(schema.user).where(eq(schema.user.id, userId));
  const grants = await db.select().from(schema.staffPermissions).where(eq(schema.staffPermissions.userId, userId));
  return { role: actor?.role, grants };
}

export async function setRecoveryKey(serviceId: string, plain: string, actorUserId: string): Promise<void> {
  const { role, grants } = await loadActor(actorUserId);
  if (!hasPermission(role, grants, "services", "update")) throw new Error("Bu işlem için yetkiniz yok.");

  const [service] = await db
    .select({ type: schema.services.type })
    .from(schema.services)
    .where(eq(schema.services.id, serviceId));
  if (service?.type !== "keepsycloud_yedek") throw new Error("KeepsyCloud hizmeti bulunamadı.");

  const recoveryKeyEncrypted = encryptSecret(plain, context(serviceId));
  await db
    .insert(schema.keepsyBackups)
    .values({ serviceId, recoveryKeyEncrypted })
    .onConflictDoUpdate({
      target: schema.keepsyBackups.serviceId,
      set: { recoveryKeyEncrypted, updatedAt: new Date() },
    });
  await writeAudit({ actorUserId, action: "recovery_key.set", targetTable: "keepsy_backups", targetId: serviceId });
}

/** Anahtar yoksa ya da yetki yoksa null. Erişim, değer dönmeden önce audit_log'a yazılır. */
export async function revealRecoveryKey(serviceId: string, actorUserId: string): Promise<string | null> {
  const [row] = await db
    .select({ encrypted: schema.keepsyBackups.recoveryKeyEncrypted, customerId: schema.services.customerId })
    .from(schema.keepsyBackups)
    .innerJoin(schema.services, eq(schema.services.id, schema.keepsyBackups.serviceId))
    .where(eq(schema.keepsyBackups.serviceId, serviceId));
  if (!row?.encrypted) return null;

  const [link] = await db
    .select({ userId: schema.customerUsers.userId })
    .from(schema.customerUsers)
    .where(and(eq(schema.customerUsers.customerId, row.customerId), eq(schema.customerUsers.userId, actorUserId)));
  const { role, grants } = await loadActor(actorUserId);
  const audit = { actorUserId, targetTable: "keepsy_backups", targetId: serviceId };
  if (!canRevealRecoveryKey(role, grants, Boolean(link))) {
    await writeAudit({ ...audit, action: "recovery_key.denied" });
    return null;
  }

  await writeAudit({ ...audit, action: "recovery_key.revealed" });
  return decryptSecret(row.encrypted, context(serviceId));
}
