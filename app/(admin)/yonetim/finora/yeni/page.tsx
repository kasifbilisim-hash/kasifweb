import type { Metadata } from "next";
import { asc, isNull } from "drizzle-orm";
import { Suspense } from "react";
import { db, schema } from "@/lib/db";
import { requireAdmin } from "@/lib/session";
import { NewLicenseForm } from "../forms";

export const metadata: Metadata = { title: "Yeni Finora lisansı", robots: { index: false } };

export default function YeniLisansPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-14">
      <h1 className="display text-4xl text-emaye sm:text-5xl">Yeni Finora lisansı</h1>
      <p className="mb-8 mt-4 text-soluk">Lisans bugün başlar ve 12 ay geçerlidir. Bitişten sonra 15 gün ek süre vardır; o da bitince program yeni anahtar ister.</p>
      <Suspense fallback={<p>Yükleniyor</p>}>
        <Content />
      </Suspense>
    </section>
  );
}

async function Content() {
  await requireAdmin();
  const customers = await db
    .select({ id: schema.customers.id, name: schema.customers.name })
    .from(schema.customers)
    .where(isNull(schema.customers.archivedAt))
    .orderBy(asc(schema.customers.name));
  return <NewLicenseForm customers={customers} />;
}
