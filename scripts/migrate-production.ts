import { spawnSync } from "node:child_process";

// Vercel yayın derlemesinde yeni tabloları kod yayına çıkmadan önce ekler. Önizleme derlemesi veritabanına dokunmaz.
// Geçiş başarısız olursa derleme durur ve eski yayın çalışmaya devam eder.
if (process.env.VERCEL_ENV !== "production") {
  console.log("Veritabanı geçişi yalnız yayın derlemesinde çalışır, atlandı.");
} else {
  const result = spawnSync("npx", ["--no-install", "drizzle-kit", "migrate"], { stdio: "inherit", shell: process.platform === "win32" });
  if (result.status !== 0) process.exit(result.status ?? 1);
  // Geçici: YONETICI_EPOSTA ile kayıtlı hesaba yönetici yetkisi verir.
  const email = process.env.YONETICI_EPOSTA?.trim();
  if (email && /^[^\s@"'&|;<>$`]+@[^\s@"'&|;<>$`]+$/.test(email)) {
    const granted = spawnSync("npx", ["--no-install", "tsx", "scripts/make-admin.ts", email], { stdio: "inherit", shell: process.platform === "win32" });
    if (granted.status !== 0) process.exit(granted.status ?? 1);
  }
}
