/*
 * Yayındaki Finora sürümü. Üçü de Vercel ortam değişkenidir; eksikse sitede indirme düğmesi yerine iletişim gösterilir.
 * Adres yalnızca https olabilir.
 */
export function getRelease() {
  const version = process.env.FINORA_VERSION ?? "", url = process.env.FINORA_DOWNLOAD_URL ?? "", sha256 = (process.env.FINORA_SHA256 ?? "").toLowerCase();
  if (!/^\d+\.\d+\.\d+$/.test(version) || !/^[0-9a-f]{64}$/.test(sha256) || !/^https:\/\/\S+$/.test(url)) return null;
  return { version, url, sha256 };
}
