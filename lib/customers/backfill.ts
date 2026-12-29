import "server-only";
import { randomUUID } from "node:crypto";
import { writeAudit } from "@/lib/audit";
import { planBackfill } from "@/lib/customers/backfill-plan";
import { db, schema } from "@/lib/db";

/*
 * Mevcut firmaları müşteri kayıtlarına bağlar. Hiçbir mevcut satır değiştirilmez.
 *
 * Uygulama planı:
 *   1. Neon'da ayrı dal ya da yedek al.
 *   2. Migration'ı uygula.
 *   3. backfillCustomers() çağır (kuru çalıştırma), sayıları ve possibleDuplicates listesini incele.
 *   4. backfillCustomers({ apply: true }) çağır. Tekrar çalıştırmak güvenlidir.
 * Uygulama henüz yeni firma açarken müşteri kaydı oluşturmadığı için, bu bağlantı eklenene kadar
 * aralıklarla yeniden çalıştırılmalıdır.
 */
export async function backfillCustomers({ apply = false }: { apply?: boolean } = {}) {
  const companies = await db.select().from(schema.companies);
  const links = await db.select({ id: schema.customerCompanies.companyId }).from(schema.customerCompanies);
  const plan = planBackfill(companies, new Set(links.map((l) => l.id)));
  if (!apply) return { ...plan, created: 0 };

  let created = 0;
  for (const item of plan.pending) {
    const customerId = randomUUID();
    // batch tek işlemdir: firma bu arada bağlandıysa tamamı geri alınır, sahipsiz müşteri kalmaz.
    await db.batch([
      db.insert(schema.customers).values({ id: customerId, ...item.customer }),
      db.insert(schema.customerCompanies).values({ companyId: item.companyId, customerId }),
      db.insert(schema.customerUsers).values({ customerId, userId: item.userId }),
    ]);
    await writeAudit({
      actorUserId: null,
      action: "customer.backfilled",
      targetTable: "customers",
      targetId: customerId,
      details: { companyId: item.companyId },
    });
    created++;
  }
  return { ...plan, created };
}
