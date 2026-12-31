import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "./register-form";

export const metadata: Metadata = { title: "Kayıt ol", robots: { index: false } };

export default function KayitPage() {
  return (
    <AuthShell
      title="Hesap oluştur"
      lead="Müşteri panelini kullanmak için hesabınızı açın. Paket satın almak için WhatsApp'tan yazın."
    >
      <Suspense>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
