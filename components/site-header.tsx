import Link from "next/link";
import { getContact } from "@/lib/contact";
import { nav, serviceMenu } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./contact-buttons";
import { Logo } from "./logo";

const linkClass = "ui whitespace-nowrap rounded-sm px-2 py-2 xl:px-3 text-[0.95rem] hover:bg-kagit hover:text-emaye";

export function SiteHeader() {
  const c = getContact();
  const wa = c.wa();
  const rest = nav.filter((n) => !["/finora", "/hizmetler", "/iletisim"].includes(n.href)); // İletişim üst şeritte durur
  return (
    <header className="sticky top-0 z-40 border-b border-cizgi bg-beyaz">
      {/* Üst şerit */}
      <div className="on-gece hidden bg-gece text-beyaz md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-1.5 text-sm">
          <p className="text-beyaz/85">Kaşif Finora, AKINSOFT bayiliği, web sitesi, teknik servis ve siber güvenlik</p>
          <p className="flex items-center gap-5">
            <Link href="/iletisim" className="hover:underline">İletişim</Link>
            <Link href="/giris" className="ui hover:underline">Müşteri girişi</Link>
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3">
        <Link href="/" aria-label="Kaşif Yazılım, ana sayfa">
          <Logo priority />
        </Link>

        {/* Masaüstü menü */}
        <nav aria-label="Ana menü" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <li><Link href="/finora" className={`${linkClass} inline-block border-b-2 border-tabela`}>Finora</Link></li>
            <li className="group relative">
              <Link href="/hizmetler" className={`${linkClass} inline-flex items-center gap-1`} aria-haspopup="true">
                Hizmetler
                <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" className="mt-0.5"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
              </Link>
              <div className="invisible absolute left-0 top-full w-[42rem] pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="border border-cizgi bg-beyaz shadow-[0_12px_32px_rgb(36_55_70/0.14)]">
                  <div className="grid grid-cols-3 divide-x divide-cizgi">
                    {serviceMenu.map((g) => (
                      <div key={g.title} className="p-2">
                        <p className="ui px-3 pb-1 pt-2 text-sm text-emaye">{g.title}</p>
                        <ul>
                          {g.items.map((s) => (
                            <li key={s.href}>
                              <Link href={s.href} className="block px-3 py-2.5 hover:bg-kagit">
                                <span className="ui block text-[0.95rem] leading-snug">{s.label}</span>
                                <span className="mt-0.5 block text-sm leading-snug text-soluk">{s.description}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {g.also ? <Link href={g.also.href} className="mx-3 mt-2 block border-t border-cizgi pt-2 text-sm text-soluk hover:text-emaye">Ayrıca: {g.also.label}</Link> : null}
                      </div>
                    ))}
                  </div>
                  <Link href="/hizmetler" className="ui block border-t border-cizgi px-5 py-3 text-emaye hover:bg-kagit">Tüm hizmetler</Link>
                </div>
              </div>
            </li>
            {rest.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/giris" className="ui hidden text-[0.95rem] hover:text-emaye sm:inline lg:hidden">Giriş</Link>
          {c.tel ? (
            <>
              <a href={c.tel} className="ui hidden items-center gap-2 whitespace-nowrap text-[0.95rem] hover:text-emaye xl:inline-flex">
                <PhoneIcon className="h-4 w-4" />
                {c.phoneText}
              </a>
              <a href={c.tel} aria-label={`Ara: ${c.phoneText}`} className="hidden h-10 w-10 place-items-center border-2 border-murekkep hover:bg-murekkep hover:text-beyaz md:grid xl:hidden">
                <PhoneIcon className="h-4 w-4" />
              </a>
            </>
          ) : null}
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="ui hidden items-center gap-2 whitespace-nowrap bg-emaye px-4 py-2.5 text-[0.95rem] text-beyaz hover:bg-murekkep sm:inline-flex">
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp<span className="sr-only"> (yeni sekmede açılır)</span>
            </a>
          ) : (
            <Link href="/iletisim" className="ui bg-dugme px-5 py-2.5 text-[0.95rem] text-beyaz hover:bg-murekkep">İletişim</Link>
          )}

          {/* Mobil menü: JavaScript gerektirmez */}
          <details className="group relative lg:hidden">
            <summary className="ui flex cursor-pointer list-none items-center gap-2 border-2 border-murekkep px-3 py-2 text-[0.95rem] [&::-webkit-details-marker]:hidden">
              Menü
              <svg aria-hidden="true" width="16" height="12" viewBox="0 0 16 12"><path d="M0 1h16M0 6h16M0 11h16" stroke="currentColor" strokeWidth="2" /></svg>
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 max-h-[calc(100dvh-9rem)] w-[min(20rem,calc(100vw-2.5rem))] overflow-y-auto overscroll-contain border border-cizgi bg-beyaz p-3 shadow-[0_12px_32px_rgb(36_55_70/0.18)]">
              <Link href="/finora" className="mb-3 block border-l-4 border-tabela bg-kagit px-3 py-2">
                <span className="ui block">Kaşif Finora</span>
                <span className="block text-sm text-soluk">Wolvox için rapor ve tahsilat programı</span>
              </Link>
              {serviceMenu.map((g) => (
                <div key={g.title} className="mb-2">
                  <p className="ui px-2 pb-1 text-sm text-emaye">{g.title}</p>
                  <ul>
                    {g.items.filter((s) => s.href !== "/finora").map((s) => (
                      <li key={s.href}><Link href={s.href} className="block px-2 py-1.5 hover:bg-kagit">{s.label}</Link></li>
                    ))}
                  </ul>
                  {g.also ? <Link href={g.also.href} className="block px-2 py-1.5 text-sm text-soluk hover:bg-kagit">Ayrıca: {g.also.label}</Link> : null}
                </div>
              ))}
              <ul className="border-t border-cizgi pt-2">
                {nav.filter((n) => n.href !== "/finora").map((item) => (
                  <li key={item.href}><Link href={item.href} className="ui block px-2 py-2 hover:bg-kagit">{item.label}</Link></li>
                ))}
                <li><Link href="/giris" className="ui block px-2 py-2 hover:bg-kagit">Müşteri girişi</Link></li>
              </ul>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
