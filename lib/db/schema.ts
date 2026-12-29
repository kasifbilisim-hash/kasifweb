import {
  bigint,
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

/*
 * Tablo ve sütun adları İngilizce (CLAUDE.md). Müşteriye görünen enum değerleri
 * docs/PLAN.md'deki gibi Türkçe kalır. Tüm zaman damgaları UTC, para birimi kuruş (integer).
 */

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

// ---------- Enum'lar ----------

export const roleEnum = pgEnum("role", ["customer", "admin", "staff"]);

export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "pending",
  "active",
  "payment_failed",
  "cancel_requested",
  "cancelled",
  "expired",
]);

export const paymentStatusEnum = pgEnum("payment_status", ["success", "failed", "pending", "refunded"]);

export const commitmentStatusEnum = pgEnum("commitment_status", [
  "bekliyor",
  "yuklendi",
  "onaylandi",
  "reddedildi",
]);

export const onboardingStatusEnum = pgEnum("onboarding_status", ["taslak", "gonderildi"]);

export const projectStageEnum = pgEnum("project_stage", [
  "bilgi_bekleniyor",
  "taahhutname_bekleniyor",
  "tasarim",
  "musteri_onayi",
  "gelistirme",
  "yayinda",
  "sonlandirildi",
]);

export const ticketCategoryEnum = pgEnum("ticket_category", [
  "teknik",
  "icerik",
  "fatura",
  "reklam",
  "iptal",
  "diger",
]);

export const ticketPriorityEnum = pgEnum("ticket_priority", ["dusuk", "normal", "yuksek"]);

export const ticketStatusEnum = pgEnum("ticket_status", [
  "acik",
  "yanit_bekliyor",
  "cevaplandi",
  "kapandi",
]);

export const agreementTypeEnum = pgEnum("agreement_type", [
  "mesafeli_satis",
  "on_bilgilendirme",
  "kvkk",
  "taahhutname",
]);

// ---------- Better Auth tabloları ----------

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: roleEnum("role").notNull().default("customer"),
  ...timestamps,
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    ...timestamps,
  },
  (t) => [index("session_user_id_idx").on(t.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    password: text("password"),
    ...timestamps,
  },
  (t) => [index("account_user_id_idx").on(t.userId)],
);

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  ...timestamps,
});

// ---------- İş tabloları ----------

export const companies = pgTable(
  "companies",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "restrict" }),
    legalName: text("legal_name").notNull(), // unvan
    taxOffice: text("tax_office").notNull(), // vergi dairesi
    taxNumber: text("tax_number").notNull(), // vergi no
    address: text("address").notNull(),
    city: text("city").notNull(), // il
    contactName: text("contact_name").notNull(), // yetkili ad
    contactPhone: text("contact_phone").notNull(),
    ...timestamps,
  },
  (t) => [index("companies_user_id_idx").on(t.userId)],
);

export const packages = pgTable("packages", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(), // web | web-ads
  name: text("name").notNull(),
  description: text("description").notNull().default(""), // kısa özet (kartlarda ve sözleşmede)
  features: jsonb("features").$type<string[]>().notNull().default([]), // "Pakete dahil" maddeleri, yönetimden düzenlenir
  // "subscription": 12 ay taahhütlü aylık abonelik (iyzico Abonelik). "one_time": tek seferlik ödeme; abonelik akışı
  // bu paketler için kapalıdır, satın alma şimdilik teklif/iletişim üzerinden yürür.
  billingType: text("billing_type").$type<"subscription" | "one_time">().notNull().default("subscription"),
  includesAds: boolean("includes_ads").notNull().default(false), // Google Ads yönetimi içerir: başlangıç formunda reklam adımı açılır
  featured: boolean("featured").notNull().default(false), // sitede öne çıkarılır
  sortOrder: integer("sort_order").notNull().default(0),
  domainFeeExtra: boolean("domain_fee_extra").notNull().default(true), // sitede "+ alan adı ücreti" gösterilir
  domainFeeKurus: integer("domain_fee_kurus"), // yıllık alan adı ücreti; null = tutar yazılmaz (kayıttan önce bildirilir)
  monthlyPriceKurus: integer("monthly_price_kurus"), // null = fiyat henüz belirlenmedi
  active: boolean("active").notNull().default(true),
  iyzicoProductRef: text("iyzico_product_ref"),
  iyzicoPlanRef: text("iyzico_plan_ref"),
  ...timestamps,
});

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "restrict" }),
    packageId: uuid("package_id")
      .notNull()
      .references(() => packages.id, { onDelete: "restrict" }),
    iyzicoSubscriptionRef: text("iyzico_subscription_ref").unique(),
    iyzicoCustomerRef: text("iyzico_customer_ref"),
    // Callback'te hangi aboneliğe ait olduğunu bulmak için; tahmin edilemez, tek kullanımlık değil
    // ama sonuç her zaman iyzico'dan sorgulanır.
    iyzicoCheckoutToken: text("iyzico_checkout_token").unique(),
    status: subscriptionStatusEnum("status").notNull().default("pending"),
    startedAt: timestamp("started_at", { withTimezone: true }),
    commitmentEndsAt: timestamp("commitment_ends_at", { withTimezone: true }),
    cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("subscriptions_company_id_idx").on(t.companyId)],
);

export const payments = pgTable(
  "payments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    subscriptionId: uuid("subscription_id")
      .notNull()
      .references(() => subscriptions.id, { onDelete: "restrict" }),
    iyzicoOrderRef: text("iyzico_order_ref").notNull(),
    amountKurus: integer("amount_kurus").notNull(),
    status: paymentStatusEnum("status").notNull(),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    invoiceUrl: text("invoice_url"), // admin yükler (Aşama 7)
    rawData: jsonb("raw_data"),
    ...timestamps,
  },
  // Webhook idempotency: aynı iyzico siparişi iki kez kaydedilmez
  (t) => [uniqueIndex("payments_iyzico_order_ref_uidx").on(t.iyzicoOrderRef)],
);

export const agreementAcceptances = pgTable(
  "agreement_acceptances",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "restrict" }),
    documentType: agreementTypeEnum("document_type").notNull(),
    documentVersion: text("document_version").notNull(),
    ip: text("ip"),
    userAgent: text("user_agent"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("agreement_acceptances_user_id_idx").on(t.userId)],
);

export const commitmentDocuments = pgTable("commitment_documents", {
  id: uuid("id").primaryKey().defaultRandom(),
  companyId: uuid("company_id")
    .notNull()
    .references(() => companies.id, { onDelete: "restrict" }),
  generatedPdfUrl: text("generated_pdf_url"),
  signedUploadUrl: text("signed_upload_url"),
  status: commitmentStatusEnum("status").notNull().default("bekliyor"),
  rejectionReason: text("rejection_reason"),
  approvedByAdminId: text("approved_by_admin_id").references(() => user.id, {
    onDelete: "set null",
  }),
  ...timestamps,
});

export const onboardingForms = pgTable("onboarding_forms", {
  id: uuid("id").primaryKey().defaultRandom(),
  companyId: uuid("company_id")
    .notNull()
    .unique()
    .references(() => companies.id, { onDelete: "restrict" }),
  data: jsonb("data").notNull().default({}),
  status: onboardingStatusEnum("status").notNull().default("taslak"),
  ...timestamps,
});

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  companyId: uuid("company_id")
    .notNull()
    .references(() => companies.id, { onDelete: "restrict" }),
  stage: projectStageEnum("stage").notNull().default("bilgi_bekleniyor"),
  notes: text("notes"),
  previewUrl: text("preview_url"), // "musteri_onayi" aşamasında müşterinin göreceği önizleme adresi (admin girer)
  ...timestamps,
});

export const projectEvents = pgTable(
  "project_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    stage: projectStageEnum("stage").notNull(),
    description: text("description").notNull(), // müşteriye görünen
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("project_events_project_id_idx").on(t.projectId)],
);

export const tickets = pgTable(
  "tickets",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    companyId: uuid("company_id")
      .notNull()
      .references(() => companies.id, { onDelete: "restrict" }),
    category: ticketCategoryEnum("category").notNull(),
    priority: ticketPriorityEnum("priority").notNull().default("normal"),
    subject: text("subject").notNull(),
    status: ticketStatusEnum("status").notNull().default("acik"),
    ...timestamps,
  },
  (t) => [index("tickets_company_id_idx").on(t.companyId)],
);

export const ticketMessages = pgTable(
  "ticket_messages",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    ticketId: uuid("ticket_id")
      .notNull()
      .references(() => tickets.id, { onDelete: "cascade" }),
    authorUserId: text("author_user_id")
      .notNull()
      .references(() => user.id, { onDelete: "restrict" }),
    message: text("message").notNull(),
    attachments: jsonb("attachments").notNull().default([]),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("ticket_messages_ticket_id_idx").on(t.ticketId)],
);

export const auditLog = pgTable(
  "audit_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    actorUserId: text("actor_user_id").references(() => user.id, { onDelete: "set null" }), // null = sistem/webhook
    action: text("action").notNull(),
    targetTable: text("target_table").notNull(),
    targetId: text("target_id"),
    details: jsonb("details"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("audit_log_target_idx").on(t.targetTable, t.targetId)],
);

// Better Auth'un veritabanı tabanlı hız sınırı tablosu. lib/rate-limit.ts de aynı tabloyu "rl:" önekli
// anahtarlarla kullanır. lastRequest milisaniye; bizde pencere başlangıcıdır.
export const rateLimit = pgTable("rate_limit", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  count: integer("count").notNull(),
  lastRequest: bigint("last_request", { mode: "number" }).notNull(),
});

// Blog yazıları. Gövde Markdown'dır; yönetim panelinden yazılır ve yayınlanır.
export const posts = pgTable(
  "posts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    excerpt: text("excerpt").notNull().default(""), // liste ve arama sonuçlarındaki açıklama
    body: text("body").notNull().default(""), // Markdown
    category: text("category").notNull().default("Genel"),
    published: boolean("published").notNull().default(false),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    authorUserId: text("author_user_id").references(() => user.id, { onDelete: "set null" }),
    ...timestamps,
  },
  (t) => [index("posts_published_idx").on(t.published, t.publishedAt)],
);

// ---------- Müşteri kaydı ve personel yetkileri ----------
// Yalnızca ekleme: mevcut tablolar (companies dahil) değişmez. companies, aboneliğin fatura profili olarak
// kalır ve customer_companies ile müşteri kaydına bağlanır (bkz. lib/customers/backfill.ts).

export const customers = pgTable(
  "customers",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(), // unvan ya da kişi adı
    taxOffice: text("tax_office"),
    taxNumber: text("tax_number"), // tekil değil: mükerrer kayıtlar elle birleştirilir
    address: text("address"),
    city: text("city"),
    contactName: text("contact_name"),
    contactPhone: text("contact_phone"),
    email: text("email"),
    notes: text("notes"), // yalnızca personel görür
    archivedAt: timestamp("archived_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [index("customers_name_idx").on(t.name)],
);

export const customerUsers = pgTable(
  "customer_users",
  {
    customerId: uuid("customer_id")
      .notNull()
      .references(() => customers.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.customerId, t.userId] }), index("customer_users_user_id_idx").on(t.userId)],
);

export const customerCompanies = pgTable(
  "customer_companies",
  {
    companyId: uuid("company_id")
      .primaryKey() // bir firma tek müşteriye bağlanır
      .references(() => companies.id, { onDelete: "cascade" }),
    customerId: uuid("customer_id")
      .notNull()
      .references(() => customers.id, { onDelete: "restrict" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("customer_companies_customer_id_idx").on(t.customerId)],
);

// Personel (role = "staff") izinleri. Satır yoksa izin yoktur. Geçerli modül/işlem listesi lib/permissions.ts'te.
export const staffPermissions = pgTable(
  "staff_permissions",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    module: text("module").notNull(),
    action: text("action").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.module, t.action] })],
);

// ---------- Ortak hizmet kayıtları ----------

export const serviceTypeEnum = pgEnum("service_type", [
  "akinsoft_lisans",
  "acronis_lisans",
  "keepsycloud_yedek",
  "sunucu",
  "svps",
  "bakim",
]);

export const serviceStatusEnum = pgEnum("service_status", ["beklemede", "aktif", "askida", "suresi_doldu", "iptal"]);

export const services = pgTable(
  "services",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    customerId: uuid("customer_id")
      .notNull()
      .references(() => customers.id, { onDelete: "restrict" }),
    type: serviceTypeEnum("type").notNull(),
    name: text("name").notNull(),
    status: serviceStatusEnum("status").notNull().default("beklemede"),
    startsAt: timestamp("starts_at", { withTimezone: true }),
    renewsAt: timestamp("renews_at", { withTimezone: true }), // tek yenileme takvimi bu sütundan okunur
    priceKurus: integer("price_kurus"), // yenileme dönemi bedeli; null = belirlenmedi
    // Türe göre alanlar, lib/services/details.ts ile doğrulanır. Gizli değer (kurtarma anahtarı) buraya yazılmaz.
    details: jsonb("details").$type<Record<string, unknown>>().notNull().default({}),
    notes: text("notes"), // yalnızca personel görür
    // İleride API eşitlemesi: elle girilen kayıtta source = "manual", diğer ikisi boş.
    source: text("source").$type<"manual" | "acronis" | "keepsycloud">().notNull().default("manual"),
    externalId: text("external_id"),
    lastSyncedAt: timestamp("last_synced_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    index("services_customer_id_idx").on(t.customerId),
    index("services_renews_at_idx").on(t.renewsAt),
    uniqueIndex("services_source_external_id_uidx").on(t.source, t.externalId),
  ],
);

export const keepsyBackups = pgTable("keepsy_backups", {
  serviceId: uuid("service_id")
    .primaryKey()
    .references(() => services.id, { onDelete: "cascade" }),
  retentionDays: integer("retention_days").notNull().default(7),
  driveReference: text("drive_reference"), // Google Drive klasör/dosya kimliği
  recoveryKeyEncrypted: text("recovery_key_encrypted"), // yalnızca lib/crypto.ts çıktısı (AES-256-GCM)
  lastBackupAt: timestamp("last_backup_at", { withTimezone: true }),
  ...timestamps,
});

// ---------- Bakım anlaşmaları ----------

// Her 12 aylık dönem ayrı satırdır; yenilemede yeni satır açılır ve services.renewsAt güncellenir.
export const maintenanceAgreements = pgTable(
  "maintenance_agreements",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    serviceId: uuid("service_id")
      .notNull()
      .references(() => services.id, { onDelete: "restrict" }),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    endsAt: timestamp("ends_at", { withTimezone: true }).notNull(), // startsAt + 12 ay
    ...timestamps,
  },
  (t) => [uniqueIndex("maintenance_agreements_service_starts_uidx").on(t.serviceId, t.startsAt)],
);

export const maintenanceItems = pgTable(
  "maintenance_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    agreementId: uuid("agreement_id")
      .notNull()
      .references(() => maintenanceAgreements.id, { onDelete: "cascade" }),
    kind: text("kind").$type<"device" | "software">().notNull(),
    name: text("name").notNull(),
    serialNumber: text("serial_number"),
    notes: text("notes"),
    ...timestamps,
  },
  (t) => [index("maintenance_items_agreement_id_idx").on(t.agreementId)],
);

// ---------- Kaşif Finora lisansları ----------

// Lisansın güncel hali. Müşteri bilgisi customers tablosundadır; bir müşterinin birden fazla lisansı olabilir.
export const finoraLicenses = pgTable(
  "finora_licenses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    customerId: uuid("customer_id")
      .notNull()
      .references(() => customers.id, { onDelete: "restrict" }),
    serial: text("serial").notNull().unique(),
    plan: text("plan").notNull(),
    startsOn: text("starts_on").notNull(), // YYYY-AA-GG: imzalı belgedeki takvim günü, saat dilimi içermez
    endsOn: text("ends_on").notNull(),
    stop: text("stop").$type<"" | "aski" | "iptal">().notNull().default(""),
    devices: jsonb("devices").$type<string[]>().notNull(),
    userLimit: integer("user_limit").notNull(),
    firmLimit: integer("firm_limit").notNull(),
    deviceLimit: integer("device_limit").notNull(),
    aiLimit: integer("ai_limit").notNull(), // günlük soru; 0 = sınırsız
    modules: jsonb("modules").$type<string[]>().notNull(),
    issued: bigint("issued", { mode: "number" }).notNull(), // son belgenin zamanı, her belgede artar
    document: text("document").notNull(), // programa giden son imzalı belge
    ...timestamps,
  },
  (t) => [index("finora_licenses_customer_id_idx").on(t.customerId), index("finora_licenses_ends_on_idx").on(t.endsOn)],
);

// Verilen her belge saklanır; silinmez ve değişmez.
export const finoraDocuments = pgTable(
  "finora_documents",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    licenseId: uuid("license_id")
      .notNull()
      .references(() => finoraLicenses.id, { onDelete: "restrict" }),
    reason: text("reason").notNull(), // verildi | yenilendi | değişti | askıya alındı | iptal edildi | açıldı
    issued: bigint("issued", { mode: "number" }).notNull(),
    document: text("document").notNull(),
    actorUserId: text("actor_user_id").references(() => user.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("finora_documents_license_issued_uidx").on(t.licenseId, t.issued)],
);

// Programın son denetimi. Yalnızca cihaz kodu ve program sürümü tutulur; IP ve ERP verisi tutulmaz.
export const finoraCheckins = pgTable(
  "finora_checkins",
  {
    licenseId: uuid("license_id")
      .notNull()
      .references(() => finoraLicenses.id, { onDelete: "cascade" }),
    device: text("device").notNull(),
    version: text("version").notNull(),
    seenAt: timestamp("seen_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.licenseId, t.device] })],
);
