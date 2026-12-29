export type BackfillCompany = {
  id: string;
  userId: string;
  legalName: string;
  taxOffice: string;
  taxNumber: string;
  address: string;
  city: string;
  contactName: string;
  contactPhone: string;
};

/**
 * Bağlanmamış her firma için bir müşteri. Aynı vergi numaralı firmalar kendiliğinden birleştirilmez
 * (numarayı kullanıcı girer; birleştirme başkasının verisini açabilir), yalnızca incelenmek üzere raporlanır.
 */
export function planBackfill(companies: readonly BackfillCompany[], linkedCompanyIds: ReadonlySet<string>) {
  const pending = companies.filter((c) => !linkedCompanyIds.has(c.id));

  const byTaxNumber = new Map<string, string[]>();
  for (const c of companies) {
    const n = c.taxNumber.trim();
    if (n) byTaxNumber.set(n, [...(byTaxNumber.get(n) ?? []), c.id]);
  }

  return {
    pending: pending.map((c) => ({
      companyId: c.id,
      userId: c.userId,
      customer: {
        name: c.legalName,
        taxOffice: c.taxOffice,
        taxNumber: c.taxNumber,
        address: c.address,
        city: c.city,
        contactName: c.contactName,
        contactPhone: c.contactPhone,
      },
    })),
    possibleDuplicates: [...byTaxNumber.values()].filter((ids) => ids.length > 1),
  };
}
