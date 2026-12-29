"use client";

import { useActionState, useState } from "react";
import { MODULES, PLANS } from "@/lib/finora/plans";
import { changeAccount, changeStatus, createLicense, updateCustomer, updateTerms, type FormState } from "./actions";

const box = "mt-1.5 w-full border-2 border-murekkep bg-duvar px-3 py-2 focus-visible:outline-tabela";
const primary = "ui bg-emaye px-6 py-3 text-beyaz hover:bg-murekkep disabled:opacity-60";
type Values = Record<string, string | string[]>;

function Field({ name, label, state, values, hint, rows, type = "text" }: { name: string; label: string; state: FormState; values: Values; hint?: string; rows?: number; type?: string }) {
  const error = state.errors?.[name], shared = {
    id: name, name, defaultValue: String(values[name] ?? ""), "aria-invalid": !!error, "aria-describedby": error ? `${name}-err` : undefined, className: box,
  };
  return (
    <div>
      <label htmlFor={name} className="ui">{label}</label>
      {rows ? <textarea rows={rows} {...shared} /> : <input type={type} {...shared} />}
      {hint ? <p className="mt-1 text-sm text-soluk">{hint}</p> : null}
      {error ? <p id={`${name}-err`} className="mt-1 text-red-800">{error}</p> : null}
    </div>
  );
}

function Message({ state }: { state: FormState }) {
  return state.message ? <p role={state.ok ? "status" : "alert"} className={state.ok ? "text-emaye" : "text-red-800"}>{state.message}</p> : null;
}

function CustomerFields({ state, values }: { state: FormState; values: Values }) {
  const p = { state, values };
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field name="name" label="Müşteri / firma adı" {...p} />
      <Field name="contactName" label="Yetkili kişi" {...p} />
      <Field name="contactPhone" label="Telefon" type="tel" {...p} />
      <Field name="email" label="E-posta" type="email" {...p} />
      <Field name="city" label="İl" {...p} />
      <Field name="taxOffice" label="Vergi dairesi" {...p} />
      <Field name="taxNumber" label="Vergi no" {...p} />
      <div className="sm:col-span-2"><Field name="notes" label="Not (müşteri görmez)" rows={3} {...p} /></div>
    </div>
  );
}

const planValues = (plan: string): Values => {
  const p = PLANS[plan];
  return { users: String(p.users), firms: String(p.firms), deviceLimit: String(p.devices), ai: String(p.ai), modules: p.modules };
};

function TermsFields({ state, values }: { state: FormState; values: Values }) {
  const [plan, setPlan] = useState(String(values.plan ?? "Profesyonel"));
  const [limits, setLimits] = useState<Values>(values);
  const p = { state, values: limits };
  return (
    <>
      <div>
        <label htmlFor="plan" className="ui">Paket</label>
        <select id="plan" name="plan" value={plan} className={box} onChange={(e) => { setPlan(e.target.value); setLimits({ ...values, ...planValues(e.target.value) }); }}>
          {Object.keys(PLANS).map((k) => <option key={k}>{k}</option>)}
        </select>
        <p className="mt-1 text-sm text-soluk">Paket seçince sınırlar dolar; bu müşteri için değiştirebilirsiniz.</p>
      </div>
      <div key={plan} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-4">
          <Field name="users" label="Kullanıcı" {...p} />
          <Field name="firms" label="Firma" {...p} />
          <Field name="deviceLimit" label="Cihaz" {...p} />
          <Field name="ai" label="Günlük AI sorusu" hint="0: sınırsız" {...p} />
        </div>
        <fieldset>
          <legend className="ui">Ek modüller</legend>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
            {Object.entries(MODULES).map(([k, label]) => (
              <label key={k} className="flex items-center gap-2">
                <input type="checkbox" name="modules" value={k} defaultChecked={(limits.modules ?? []).includes(k)} className="h-4 w-4 accent-emaye" /> {label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <Field name="devices" label="Cihaz kodları" rows={2} state={state} values={values} hint="Müşterinin Finora > Lisans sayfasındaki kod. Birden çoksa her satıra bir kod." />
    </>
  );
}

export function NewLicenseForm({ customers }: { customers: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(createLicense, {});
  const values: Values = state.values ?? { plan: "Profesyonel", ...planValues("Profesyonel") };
  const [chosen, setChosen] = useState(String(values.customerId ?? ""));
  return (
    <form key={state.version ?? 0} action={action} className="space-y-6" noValidate>
      <div>
        <label htmlFor="customerId" className="ui">Müşteri</label>
        <select id="customerId" name="customerId" value={chosen} onChange={(e) => setChosen(e.target.value)} className={box}>
          <option value="">Yeni müşteri</option>
          {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      {chosen ? null : <CustomerFields state={state} values={values} />}
      <TermsFields state={state} values={values} />
      <Message state={state} />
      <button type="submit" disabled={pending} className={primary}>{pending ? "Hazırlanıyor" : "12 aylık lisans ver"}</button>
    </form>
  );
}

export function TermsForm({ id, initial }: { id: string; initial: Values }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateTerms.bind(null, id), {});
  return (
    <form key={state.version ?? 0} action={action} className="space-y-4" noValidate>
      <TermsFields state={state} values={state.values ?? initial} />
      <Message state={state} />
      <button type="submit" disabled={pending} className={primary}>{pending ? "Kaydediliyor" : "Lisansı güncelle"}</button>
    </form>
  );
}

export function CustomerForm({ id, initial }: { id: string; initial: Values }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateCustomer.bind(null, id), {});
  return (
    <form key={state.version ?? 0} action={action} className="space-y-4" noValidate>
      <CustomerFields state={state} values={state.values ?? initial} />
      <p className="text-sm text-soluk">Ad değişirse lisanstaki ad, sonraki yenileme ya da güncellemede değişir.</p>
      <Message state={state} />
      <button type="submit" disabled={pending} className={primary}>{pending ? "Kaydediliyor" : "Müşteriyi kaydet"}</button>
    </form>
  );
}

export function LicenseActions({ id, stopped }: { id: string; stopped: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(changeStatus.bind(null, id), {});
  return (
    <div className="space-y-5">
      <Message state={state} />
      <form action={action}>
        <button type="submit" name="action" value="renew" disabled={pending} className={primary}>12 ay yenile</button>
        <p className="mt-2 text-sm text-soluk">Kalan süre yanmaz, bitiş tarihine eklenir.{stopped ? " Durdurulmuş lisansı da yeniden açar." : ""}</p>
      </form>
      {stopped ? (
        <form action={action}>
          <button type="submit" name="action" value="resume" disabled={pending} className={primary}>Lisansı yeniden aç</button>
        </form>
      ) : (
        <form key={state.version ?? 0} action={action} className="space-y-3 border-t border-cizgi pt-5">
          <label htmlFor="stop" className="ui">Lisansı durdur</label>
          <select id="stop" name="stop" defaultValue="aski" className={box}>
            <option value="aski">Askıya al</option>
            <option value="iptal">İptal et</option>
          </select>
          <label className="flex items-start gap-2"><input type="checkbox" name="onay" className="mt-1 h-4 w-4 accent-emaye" /> Program müşteride açılmayacak, onaylıyorum</label>
          <button type="submit" disabled={pending} className="ui border-2 border-red-800 px-6 py-3 text-red-800 hover:bg-red-800 hover:text-beyaz disabled:opacity-60">Durdur</button>
        </form>
      )}
    </div>
  );
}

export function AccountForm({ id, accounts }: { id: string; accounts: { id: string; name: string; email: string }[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(changeAccount.bind(null, id), {});
  return (
    <div className="space-y-4">
      {accounts.length ? (
        <ul className="space-y-2">
          {accounts.map((a) => (
            <li key={a.id}>
              {a.name}<span className="block text-sm text-soluk">{a.email}</span>
              <form action={action}>
                <input type="hidden" name="remove" value={a.id} />
                <button type="submit" disabled={pending} className="text-sm text-red-800 underline underline-offset-4">Bağlantıyı kaldır</button>
              </form>
            </li>
          ))}
        </ul>
      ) : <p className="text-soluk">Bağlı hesap yok; müşteri lisansını panelde göremez.</p>}
      <form key={state.version ?? 0} action={action} className="space-y-3" noValidate>
        <Field name="account" label="Hesabın e-postası" type="email" state={state} values={state.values ?? {}} hint="Müşteri önce siteden kayıt olmalı. E-postalar doğrulanmaz: hesabı müşterinin açtığını telefonla teyit edin." />
        <Message state={state} />
        <button type="submit" disabled={pending} className={primary}>Hesabı bağla</button>
      </form>
    </div>
  );
}
