CREATE TABLE "finora_checkins" (
	"license_id" uuid NOT NULL,
	"device" text NOT NULL,
	"version" text NOT NULL,
	"seen_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "finora_checkins_license_id_device_pk" PRIMARY KEY("license_id","device")
);
--> statement-breakpoint
CREATE TABLE "finora_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"license_id" uuid NOT NULL,
	"reason" text NOT NULL,
	"issued" bigint NOT NULL,
	"document" text NOT NULL,
	"actor_user_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "finora_licenses" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"customer_id" uuid NOT NULL,
	"serial" text NOT NULL,
	"plan" text NOT NULL,
	"starts_on" text NOT NULL,
	"ends_on" text NOT NULL,
	"stop" text DEFAULT '' NOT NULL,
	"devices" jsonb NOT NULL,
	"user_limit" integer NOT NULL,
	"firm_limit" integer NOT NULL,
	"device_limit" integer NOT NULL,
	"ai_limit" integer NOT NULL,
	"modules" jsonb NOT NULL,
	"issued" bigint NOT NULL,
	"document" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "finora_licenses_serial_unique" UNIQUE("serial")
);
--> statement-breakpoint
ALTER TABLE "finora_checkins" ADD CONSTRAINT "finora_checkins_license_id_finora_licenses_id_fk" FOREIGN KEY ("license_id") REFERENCES "public"."finora_licenses"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finora_documents" ADD CONSTRAINT "finora_documents_license_id_finora_licenses_id_fk" FOREIGN KEY ("license_id") REFERENCES "public"."finora_licenses"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finora_documents" ADD CONSTRAINT "finora_documents_actor_user_id_user_id_fk" FOREIGN KEY ("actor_user_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "finora_licenses" ADD CONSTRAINT "finora_licenses_customer_id_customers_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customers"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "finora_documents_license_issued_uidx" ON "finora_documents" USING btree ("license_id","issued");--> statement-breakpoint
CREATE INDEX "finora_licenses_customer_id_idx" ON "finora_licenses" USING btree ("customer_id");--> statement-breakpoint
CREATE INDEX "finora_licenses_ends_on_idx" ON "finora_licenses" USING btree ("ends_on");