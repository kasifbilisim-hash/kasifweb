import { spawnSync } from "node:child_process";

// Vercel yayın derlemesinde yeni tabloları kod yayına çıkmadan önce ekler. Önizleme derlemesi veritabanına dokunmaz.
// Geçiş başarısız olursa derleme durur ve eski yayın çalışmaya devam eder.
if (process.env.VERCEL_ENV !== "production") {
  console.log("Veritabanı geçişi yalnız yayın derlemesinde çalışır, atlandı.");
} else {
  const result = spawnSync("npx", ["--no-install", "drizzle-kit", "migrate"], { stdio: "inherit", shell: process.platform === "win32" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
