export interface PostalData {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
  carta?: string;
}

interface PostalSantaProps {
  postal: PostalData;
  fechaFormateada: string;
}

export function PostalSanta({ postal, fechaFormateada }: PostalSantaProps) {
  return (
    <article className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#14532d] via-[#166534] to-[#0e4425] p-3.5 shadow-xl sm:p-5">
      {/* Borde superior ilustrado con motivos navideños */}
      <div
        aria-hidden="true"
        className="mb-3 flex items-center justify-between px-1 text-lg sm:text-xl"
      >
        <div className="flex items-center gap-2">
          <span>🎄</span>
          <span>🌺</span>
          <span>🧤</span>
        </div>
        <div className="flex items-center gap-2">
          <span>🕯️</span>
          <span>🍬</span>
          <span>🧦</span>
        </div>
      </div>

      {/* Hoja blanca pautada estilo "Dear Santa" */}
      <div className="relative rounded-xl bg-white p-5 text-[#1f2937] shadow-md sm:p-7">
        {/* Encabezado rojo caligráfico */}
        <div className="mb-4 border-b border-[#bbf7d0] pb-3 text-center">
          <p className="font-script text-4xl font-bold text-[#dc2626] sm:text-5xl">
            Para {postal.nombre}
          </p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#166534]">
            Desde el Polo Norte hasta {postal.ciudad}
          </p>
        </div>

        {/* Cuerpo de la carta sobre líneas verdes suaves */}
        <div
          className="px-1 py-1 font-serif text-[15px] leading-[1.9] text-[#1f2937] sm:text-base"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0px, transparent 29px, rgba(22, 101, 52, 0.16) 29px, rgba(22, 101, 52, 0.16) 30px)",
          }}
        >
          <div className="whitespace-pre-line">{postal.respuesta}</div>
        </div>

        {/* Firma y Sello Oficial de Santa (rojo con letras doradas) */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#bbf7d0] pt-4">
          <div>
            <p className="font-script text-3xl font-bold text-[#dc2626]">
              Santa Claus
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#166534]">
              1 Santa Claus Lane • Polo Norte
            </p>
          </div>

          <div
            aria-label="Sello Oficial de Santa Claus - Polo Norte"
            className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-double border-[#fbbf24] bg-[radial-gradient(circle,_#dc2626_0%,_#991b1b_100%)] p-1.5 text-center shadow-md"
          >
            <span className="text-[8px] font-bold uppercase tracking-widest text-[#fde68a]">
              Polo Norte
            </span>
            <span className="my-0.5 text-lg leading-none" aria-hidden="true">
              🛷
            </span>
            <span className="text-[8px] font-extrabold uppercase tracking-wider text-[#fbbf24]">
              Sello Oficial
            </span>
            <span className="text-[7px] font-semibold uppercase tracking-wider text-[#fde68a]">
              Santa Claus
            </span>
          </div>
        </div>

        {/* Referencia a la carta original enviada */}
        {postal.carta && (
          <div className="mt-4 rounded-xl border border-[#166534]/20 bg-[#f0fdf4] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#166534]">
              Carta enviada por {postal.nombre} ({fechaFormateada})
            </p>
            <p className="mt-1 text-sm italic leading-relaxed text-[#374151]">
              &ldquo;{postal.carta}&rdquo;
            </p>
          </div>
        )}
      </div>

      {/* Borde inferior ilustrado */}
      <div
        aria-hidden="true"
        className="mt-3 flex items-center justify-between px-1 text-lg sm:text-xl"
      >
        <div className="flex items-center gap-2">
          <span>🎁</span>
          <span>🍪</span>
          <span>☕</span>
        </div>
        <div className="flex items-center gap-2">
          <span>🔔</span>
          <span>⭐</span>
          <span>⛄</span>
        </div>
      </div>
    </article>
  );
}
