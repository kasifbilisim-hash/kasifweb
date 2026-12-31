import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { getContact, packageWaMessage } from "@/lib/contact";
import { db, schema } from "@/lib/db";

export const metadata: Metadata = { title: "Paket bilgisi", robots: { index: false } };

export default function AbonelikPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-5 py-16">Yükleniyor</p>}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Promise<{ slug: string }> }): Promise<never> {
  const { slug } = await params;

  const [pkg] = await db.select().from(schema.packages).where(eq(schema.packages.slug, slug));
  if (!pkg || !pkg.active) notFound();

  redirect(getContact().wa(packageWaMessage(pkg.name)) ?? "/iletisim");
}
