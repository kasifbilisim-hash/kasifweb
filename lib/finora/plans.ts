/* Paket ve modül tanımları; istemci formu da kullanır. Program tarafındaki karşılığı lisans_paneli/registry.py. */
export const MODULES = { uyari: "Uyarılar", ozel: "Özel Rapor", otomasyon: "Otomasyon", ai: "Finora AI" } as const;
export type ModuleKey = keyof typeof MODULES;
const ALL = Object.keys(MODULES) as ModuleKey[];

export const PLANS: Record<string, { users: number; firms: number; devices: number; ai: number; modules: ModuleKey[] }> = {
  Başlangıç: { users: 2, firms: 1, devices: 1, ai: 0, modules: ["uyari"] },
  Profesyonel: { users: 5, firms: 3, devices: 3, ai: 100, modules: ALL },
  Enterprise: { users: 50, firms: 20, devices: 20, ai: 0, modules: ALL },
};
