/*
 * Saf yetki denetimi. Yönetici her şeyi yapar, personel yalnızca staff_permissions satırı olanı,
 * müşteri bu modüllerde hiçbir şeyi. requireAdmin() davranışı değişmez.
 */

export const PERMISSIONS = {
  customers: ["view", "create", "update", "delete"],
  services: ["view", "create", "update", "delete", "reveal_secret"],
  maintenance: ["view", "create", "update", "delete"],
  tickets: ["view", "create", "update", "delete"],
  quotes: ["view", "create", "update", "delete"],
  contracts: ["view", "create", "update", "delete"],
} as const;

export type PermissionModule = keyof typeof PERMISSIONS;
export type PermissionAction<M extends PermissionModule = PermissionModule> = (typeof PERMISSIONS)[M][number];
export type PermissionGrant = { module: string; action: string };

export function hasPermission<M extends PermissionModule>(
  role: string | null | undefined,
  grants: readonly PermissionGrant[],
  module: M,
  action: PermissionAction<M>,
): boolean {
  if (!Object.hasOwn(PERMISSIONS, module) || !(PERMISSIONS[module] as readonly string[]).includes(action)) return false;
  if (role === "admin") return true;
  if (role !== "staff") return false;
  return grants.some((g) => g.module === module && g.action === action);
}

/** Kurtarma anahtarı: hizmetin sahibi müşterinin kullanıcısı, yönetici ya da açıkça yetkilendirilmiş personel. */
export function canRevealRecoveryKey(
  role: string | null | undefined,
  grants: readonly PermissionGrant[],
  belongsToCustomer: boolean,
): boolean {
  return belongsToCustomer || hasPermission(role, grants, "services", "reveal_secret");
}
