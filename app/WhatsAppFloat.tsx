"use client";
import { useEffect, useState } from "react";
import { NEGOCIO } from "@/lib/site";

const HREF = NEGOCIO.whatsapp
  ? `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent("Hola, quiero agendar mi depilación láser")}`
  : NEGOCIO.instagram;

function WaGlyph() {
  return (
    <svg className="wa-glyph" viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.04a9.87 9.87 0 0 0 4.71 1.197h.005zm5.683-5.207c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  const [bubble, setBubble] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("av_wa_bubble")) return;
    const t = setTimeout(() => setBubble(true), 2600); // saludo de asistente, una vez por sesión
    return () => clearTimeout(t);
  }, []);
  const seen = () => sessionStorage.setItem("av_wa_bubble", "1");
  const close = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); seen(); setBubble(false); };

  return (
    <div className="wa-float">
      {bubble && (
        <a href={HREF} target="_blank" rel="noopener noreferrer" className="wa-bubble" onClick={seen}>
          <button type="button" className="wa-bubble-x" aria-label="Cerrar" onClick={close}>✕</button>
          ¡Hola! <span aria-hidden="true">💜</span> ¿Agendamos tu valoración? Escribinos por WhatsApp.
        </a>
      )}
      <a href={HREF} target="_blank" rel="noopener noreferrer" className="wa-btn" aria-label="Escríbenos por WhatsApp" onClick={seen}>
        <WaGlyph />
        <span className="wa-badge" aria-hidden="true" />
      </a>
    </div>
  );
}
