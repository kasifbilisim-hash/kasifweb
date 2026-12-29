"use client";

import { useState } from "react";

export function CopyLicenseKey({ id, text }: { id: string; text: string }) {
  const [note, setNote] = useState("");
  return (
    <div>
      <label htmlFor={`belge-${id}`} className="ui">Lisans anahtarı</label>
      <textarea id={`belge-${id}`} readOnly rows={4} value={text} className={"mt-1.5 w-full break-all border-2 border-murekkep bg-duvar px-3 py-2 font-mono text-xs focus-visible:outline-tabela"} onFocus={(e) => e.target.select()} />
      <button type="button" className={"ui mt-3 bg-emaye px-6 py-3 text-beyaz hover:bg-murekkep"} onClick={() => navigator.clipboard.writeText(text).then(() => setNote("Kopyalandı."), () => setNote("Kopyalanamadı; metni seçip kopyalayın."))}>Anahtarı kopyala</button>
      <p role="status" className="mt-2 text-sm text-soluk">{note}</p>
    </div>
  );
}
