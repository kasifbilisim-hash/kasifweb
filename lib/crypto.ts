import "server-only";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

/*
 * Veritabanında şifreli tutulan gizli değerler için AES-256-GCM. Anahtar SERVICE_SECRETS_KEY (32 bayt base64).
 * context (örn. hizmet kimliği) doğrulamaya katılır: şifreli metin başka bir satıra kopyalanırsa açılmaz.
 * Biçim: v1.<iv>.<etiket>.<şifreli metin>, hepsi base64url.
 */

const VERSION = "v1";

function key(): Buffer {
  const raw = process.env.SERVICE_SECRETS_KEY ?? "";
  const buf = Buffer.from(raw, "base64");
  if (buf.length !== 32) throw new Error("SERVICE_SECRETS_KEY tanımlı değil ya da 32 bayt base64 değil.");
  return buf;
}

export function encryptSecret(plain: string, context: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv, { authTagLength: 16 });
  cipher.setAAD(Buffer.from(context, "utf8"));
  const data = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return [VERSION, ...[iv, cipher.getAuthTag(), data].map((b) => b.toString("base64url"))].join(".");
}

export function decryptSecret(payload: string, context: string): string {
  const [version, iv, tag, data, ...rest] = payload.split(".");
  if (version !== VERSION || !iv || !tag || data === undefined || rest.length) throw new Error("Geçersiz şifreli değer.");
  const decipher = createDecipheriv("aes-256-gcm", key(), Buffer.from(iv, "base64url"), { authTagLength: 16 });
  decipher.setAAD(Buffer.from(context, "utf8"));
  decipher.setAuthTag(Buffer.from(tag, "base64url"));
  return Buffer.concat([decipher.update(Buffer.from(data, "base64url")), decipher.final()]).toString("utf8");
}
