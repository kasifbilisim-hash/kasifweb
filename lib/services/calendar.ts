import "server-only";
import { and, asc, eq, gte, lt, ne } from "drizzle-orm";
import { db, schema } from "@/lib/db";

/**
 * Bütün hizmet türlerinin tek yenileme takvimi: [from, to) aralığı, UTC. İptal edilenler hariç.
 * Müşteri panelinde customerId mutlaka oturumdaki kullanıcının customer_users kaydından gelmelidir;
 * yetki denetimi çağırana aittir.
 */
export function listRenewals({ from, to, customerId }: { from: Date; to: Date; customerId?: string }) {
  const s = schema.services;
  return db
    .select({
      serviceId: s.id,
      type: s.type,
      name: s.name,
      status: s.status,
      renewsAt: s.renewsAt,
      priceKurus: s.priceKurus,
      customerId: s.customerId,
      customerName: schema.customers.name,
    })
    .from(s)
    .innerJoin(schema.customers, eq(schema.customers.id, s.customerId))
    .where(
      and(
        gte(s.renewsAt, from),
        lt(s.renewsAt, to),
        ne(s.status, "iptal"),
        customerId ? eq(s.customerId, customerId) : undefined,
      ),
    )
    .orderBy(asc(s.renewsAt));
}
