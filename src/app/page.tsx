"use client";

import { FormEvent, useEffect, useState } from "react";
import { NavidadDecoracion } from "@/components/NavidadDecoracion";
import { PostalSanta, type PostalData } from "@/components/PostalSanta";

const MAX_CARTA = 500;

const SUGERENCIAS_RAPIDAS = [
  {
    etiqueta: "Buen año en familia",
    texto:
      "Querido Santa, este año me esforcé mucho y estoy muy agradecido por mi familia. Deseo mucha salud, paz y alegría para todos.",
  },
  {
    etiqueta: "Saludo a los elfos y Rodolfo",
    texto:
      "¡Hola Santa! Mándale un abrazo enorme a los elfos del taller y dale una zanahoria extra a Rodolfo antes de preparar el trineo.",
  },
  {
    etiqueta: "Un deseo especial",
    texto:
      "Querido Santa, esta Navidad no pido nada material; solo deseo momentos felices, unión y mucha magia en mi hogar.",
  },
  {
    etiqueta: "Sorpresa navideña",
    texto:
      "Querido Santa, me encantaría recibir un libro de aventuras o una sorpresa especial elegida por ti y los elfos.",
  },
];

type TabActiva = "postal" | "recientes";

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-MX", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [sePortoBien, setSePortoBien] = useState<"si" | "no" | "">("");
  const [carta, setCarta] = useState("");

  const [tabActiva, setTabActiva] = useState<TabActiva>("postal");
  const [enviando, setEnviando] = useState(false);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [postalActual, setPostalActual] = useState<PostalData | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<PostalData[]>([]);

  async function cargarCartasRecientes() {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: PostalData[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso en carga inicial para no interrumpir la experiencia
    } finally {
      setCargandoRecientes(false);
    }
  }

  useEffect(() => {
    let activo = true;
    fetch("/api/cartas", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { cartas?: PostalData[] } | null) => {
        if (activo && data && Array.isArray(data.cartas)) {
          setCartasRecientes(data.cartas);
        }
      })
      .catch(() => {
        // Silencioso en carga inicial para no interrumpir la experiencia
      })
      .finally(() => {
        if (activo) {
          setCargandoRecientes(false);
        }
      });

    return () => {
      activo = false;
    };
  }, []);

  function aplicarSugerencia(textoSugerido: string) {
    setError(null);
    setCarta((actual) => {
      const limpio = actual.trim();
      if (!limpio) {
        return textoSugerido.slice(0, MAX_CARTA);
      }
      const combinado = `${limpio} ${textoSugerido}`;
      return combinado.slice(0, MAX_CARTA);
    });
  }

  async function manejarEnvio(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setError(
        "Por favor completa tu nombre, tu ciudad y tu carta para Santa."
      );
      return;
    }

    if (sePortoBien !== "si" && sePortoBien !== "no") {
      setError("Por favor indica si te portaste bien este año (Sí o No).");
      return;
    }

    if (cartaLimpia.length > MAX_CARTA) {
      setError(`Tu carta no puede exceder los ${MAX_CARTA} caracteres.`);
      return;
    }

    setEnviando(true);
    setTabActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          sePortoBien,
          carta: cartaLimpia,
        }),
      });

      const data = (await res.json()) as {
        carta?: PostalData;
        error?: string;
      };

      if (!res.ok || !data.carta) {
        setError(
          data.error ?? "No pudimos entregar tu carta. Intenta de nuevo."
        );
        return;
      }

      setPostalActual(data.carta);
      setCarta("");
      setSePortoBien("");
      await cargarCartasRecientes();
    } catch {
      setError(
        "Ocurrió un problema de conexión con el Polo Norte. Intenta de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  }

  const restantes = MAX_CARTA - carta.length;

  return (
    <div className="bg-navidad-carmesi relative min-h-screen overflow-hidden text-[#fffaf1]">
      <NavidadDecoracion />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-16 pb-12 sm:px-6 sm:pt-20 lg:px-8">
        {/* Encabezado festivo dorado */}
        <header className="mb-8 text-center lg:mb-10">
          <p className="font-serif text-sm font-semibold uppercase tracking-[0.25em] text-[#fde68a] sm:text-base">
            ✦ Feliz Navidad • Polo Norte ✦
          </p>

          <h1 className="mt-2 font-script text-5xl font-bold text-[#fde047] gold-title-glow sm:text-6xl lg:text-7xl">
            La Correspondencia de Santa
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-[#ffe9d6] sm:text-base">
            Escribe tu carta entre luces, pinos y regalos, y recibe una postal
            mágica de respuesta directa desde el taller de Santa.
          </p>
        </header>

        {/* Diseño en dos paneles sobre el fondo navideño */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Panel izquierdo: Formulario estilo carta "Querido Santa" */}
          <section
            aria-labelledby="titulo-formulario"
            className="lg:col-span-5"
          >
            <div className="airmail-border rounded-3xl p-3 shadow-[0_20px_50px_rgba(40,4,8,0.5)]">
              <div className="rounded-2xl bg-white p-5 text-[#231712] sm:p-6">
                {/* Cabecera "Querido Santa," con pino y estrellas */}
                <div className="mb-4 flex items-start justify-between gap-3 border-b border-dashed border-[#d6c2a5] pb-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-[#f59e0b]">
                      <span aria-hidden="true">★</span>
                      <span className="text-xs" aria-hidden="true">✦</span>
                    </div>
                    <h2
                      id="titulo-formulario"
                      className="font-script text-4xl font-bold text-[#991b1b] sm:text-5xl"
                    >
                      Querido Santa,
                    </h2>
                    <p className="mt-1 font-script text-xl text-[#166534]">
                      Espero que estés muy bien.
                    </p>
                  </div>

                  {/* Pino navideño ilustrado con estrellas */}
                  <div className="relative shrink-0" aria-hidden="true">
                    <span className="absolute -top-1 -left-2 text-sm text-[#f59e0b]">
                      ★
                    </span>
                    <span className="absolute top-3 -right-1 text-xs text-[#f59e0b]">
                      ★
                    </span>
                    <svg viewBox="0 0 80 96" className="h-20 w-16">
                      <polygon points="40,6 14,42 66,42" fill="#4d7c4a" />
                      <polygon points="40,24 10,64 70,64" fill="#3f6a3c" />
                      <polygon points="40,42 6,82 74,82" fill="#2f572d" />
                      <rect x="34" y="82" width="12" height="10" fill="#7c4a2d" />
                      <circle cx="36" cy="34" r="2.2" fill="#fde68a" />
                      <circle cx="48" cy="52" r="2.2" fill="#fde68a" />
                      <circle cx="28" cy="58" r="2.2" fill="#fde68a" />
                      <circle cx="44" cy="72" r="2.2" fill="#fde68a" />
                      <circle cx="24" cy="74" r="2.2" fill="#fde68a" />
                    </svg>
                  </div>
                </div>

                <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="nombre"
                      className="mb-1 block font-script text-xl font-bold text-[#2b1d16]"
                    >
                      Tu nombre
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Mi nombre es..."
                      maxLength={80}
                      required
                      disabled={enviando}
                      className="w-full border-b-2 border-[#3f6a3c]/50 bg-[#fffdf9] px-2 py-2 text-base text-[#231712] placeholder:text-[#8d796c] focus:border-[#991b1b] focus:outline-none disabled:opacity-60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ciudad"
                      className="mb-1 block font-script text-xl font-bold text-[#2b1d16]"
                    >
                      Tu ciudad
                    </label>
                    <input
                      id="ciudad"
                      name="ciudad"
                      type="text"
                      value={ciudad}
                      onChange={(e) => setCiudad(e.target.value)}
                      placeholder="Te escribo desde..."
                      maxLength={80}
                      required
                      disabled={enviando}
                      className="w-full border-b-2 border-[#3f6a3c]/50 bg-[#fffdf9] px-2 py-2 text-base text-[#231712] placeholder:text-[#8d796c] focus:border-[#991b1b] focus:outline-none disabled:opacity-60"
                    />
                  </div>

                  <fieldset disabled={enviando}>
                    <legend className="mb-2 block font-script text-xl font-bold text-[#2b1d16]">
                      ¿Te portaste bien este año?
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                      <label
                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-4 py-2.5 text-sm font-semibold transition ${
                          sePortoBien === "si"
                            ? "border-[#166534] bg-[#f0fdf4] text-[#14532d] shadow-xs"
                            : "border-[#d6c2a5] bg-[#fffdf9] text-[#4a372d] hover:border-[#3f6a3c]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="sePortoBien"
                          value="si"
                          checked={sePortoBien === "si"}
                          onChange={() => setSePortoBien("si")}
                          className="h-4 w-4 accent-[#166534]"
                        />
                        <span>😇 Sí</span>
                      </label>

                      <label
                        className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-4 py-2.5 text-sm font-semibold transition ${
                          sePortoBien === "no"
                            ? "border-[#991b1b] bg-[#fef2f2] text-[#991b1b] shadow-xs"
                            : "border-[#d6c2a5] bg-[#fffdf9] text-[#4a372d] hover:border-[#991b1b]/60"
                        }`}
                      >
                        <input
                          type="radio"
                          name="sePortoBien"
                          value="no"
                          checked={sePortoBien === "no"}
                          onChange={() => setSePortoBien("no")}
                          className="h-4 w-4 accent-[#991b1b]"
                        />
                        <span>😜 No</span>
                      </label>
                    </div>
                  </fieldset>

                  <div>
                    <div className="mb-1 flex items-center justify-between">
                      <label
                        htmlFor="carta"
                        className="block font-script text-xl font-bold text-[#2b1d16]"
                      >
                        Tu carta para Santa
                      </label>
                      <span
                        className={`text-xs font-semibold ${
                          restantes <= 40 ? "text-[#b91c1c]" : "text-[#6b5549]"
                        }`}
                      >
                        {carta.length}/{MAX_CARTA}
                      </span>
                    </div>
                    <textarea
                      id="carta"
                      name="carta"
                      rows={5}
                      value={carta}
                      onChange={(e) =>
                        setCarta(e.target.value.slice(0, MAX_CARTA))
                      }
                      placeholder="Para esta Navidad me gustaría..."
                      maxLength={MAX_CARTA}
                      required
                      disabled={enviando}
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(63, 106, 60, 0.22) 27px, rgba(63, 106, 60, 0.22) 28px)",
                      }}
                      className="w-full resize-y rounded-lg border border-[#d6c2a5] bg-[#fffef9] px-3 py-2 text-base leading-[28px] text-[#231712] placeholder:text-[#8d796c] focus:border-[#166534] focus:outline-none focus:ring-2 focus:ring-[#166534]/20 disabled:opacity-60"
                    />
                  </div>

                  {/* Chips de sugerencias rápidas */}
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#6b5549]">
                      Sugerencias rápidas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                        <button
                          key={sugerencia.etiqueta}
                          type="button"
                          disabled={enviando}
                          onClick={() => aplicarSugerencia(sugerencia.texto)}
                          className="rounded-full border border-[#d97706]/45 bg-[#fef3c7]/75 px-3 py-1.5 text-xs font-semibold text-[#78350f] transition hover:border-[#b91c1c] hover:bg-[#fee2e2] hover:text-[#991b1b] focus:outline-none focus:ring-2 focus:ring-[#f59e0b]/50 disabled:opacity-50"
                        >
                          + {sugerencia.etiqueta}
                        </button>
                      ))}
                    </div>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-[#dc2626]/40 bg-[#fef2f2] px-4 py-3 text-sm font-medium text-[#991b1b]"
                    >
                      {error}
                    </div>
                  )}

                  {/* Pie ilustrado con elfos y regalo */}
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-between border-t border-dashed border-[#d6c2a5] pt-3 text-sm"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="text-xl">🧝‍♂️</span>
                      <span className="text-xl">🧝‍♀️</span>
                      <span className="font-script text-lg font-bold text-[#166534]">
                        ¡Feliz Navidad!
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-script text-lg font-bold text-[#991b1b]">
                        ¡Gracias, Santa!
                      </span>
                      <span className="text-lg">🎁</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={enviando}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#166534] to-[#14532d] px-5 py-3.5 text-base font-bold text-white shadow-md transition hover:from-[#15803d] hover:to-[#166534] focus:outline-none focus:ring-2 focus:ring-[#fbbf24] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span aria-hidden="true">🛷</span>
                    {enviando
                      ? "Enviando al Polo Norte..."
                      : "Enviar carta al Polo Norte"}
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* Panel derecho: Buzón postal navideño */}
          <section
            aria-labelledby="titulo-buzon"
            className="lg:col-span-7"
          >
            <div className="flex h-full flex-col rounded-3xl border-2 border-[#fbbf24]/50 bg-[#fffaf2] p-6 text-[#231712] shadow-[0_20px_50px_rgba(40,4,8,0.5)] sm:p-7">
              <div className="mb-5 flex flex-col gap-4 border-b border-[#ead8bf] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2
                    id="titulo-buzon"
                    className="font-display text-2xl font-bold tracking-wide text-[#14532d]"
                  >
                    Buzón Postal Navideño
                  </h2>
                  <p className="mt-0.5 text-sm text-[#5c463b]">
                    Respuestas oficiales desde la cabaña de Santa.
                  </p>
                </div>

                {/* Pestañas */}
                <div
                  role="tablist"
                  aria-label="Vistas del buzón"
                  className="inline-flex rounded-xl bg-[#f3e6d3] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tabActiva === "postal"}
                    onClick={() => setTabActiva("postal")}
                    className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                      tabActiva === "postal"
                        ? "bg-[#991b1b] text-white shadow-sm"
                        : "text-[#4a372d] hover:text-[#991b1b]"
                    }`}
                  >
                    Postal de Santa
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tabActiva === "recientes"}
                    onClick={() => {
                      setTabActiva("recientes");
                      void cargarCartasRecientes();
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                      tabActiva === "recientes"
                        ? "bg-[#991b1b] text-white shadow-sm"
                        : "text-[#4a372d] hover:text-[#991b1b]"
                    }`}
                  >
                    Cartas recientes
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        tabActiva === "recientes"
                          ? "bg-white/20 text-white"
                          : "bg-[#e3cfb3] text-[#3a2a21]"
                      }`}
                    >
                      {cartasRecientes.length}
                    </span>
                  </button>
                </div>
              </div>

              {/* Contenido del buzón */}
              <div className="flex-1">
                {enviando ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#d97706]/50 bg-[#fef8eb] p-8 text-center"
                  >
                    <div className="mb-4 flex h-16 w-16 animate-bounce items-center justify-center rounded-full bg-[#dc2626]/10 text-3xl">
                      🧝
                    </div>
                    <p className="font-display text-xl font-bold text-[#14532d]">
                      Los elfos están entregando tu carta...
                    </p>
                    <p className="mt-2 max-w-sm text-sm text-[#5c463b]">
                      Rodolfo está preparando su nariz brillante para traer la
                      postal de Santa de vuelta.
                    </p>
                  </div>
                ) : tabActiva === "postal" ? (
                  postalActual ? (
                    <PostalSanta
                      postal={postalActual}
                      fechaFormateada={formatearFecha(postalActual.createdAt)}
                    />
                  ) : (
                    <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border-8 border-[#166534] bg-white p-8 text-center shadow-inner">
                      <span className="mb-3 text-4xl" aria-hidden="true">
                        🎄
                      </span>
                      <h3 className="font-script text-3xl font-bold text-[#dc2626]">
                        Tu carta de Santa aparecerá aquí
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#374151]">
                        Completa el formulario de la izquierda con tu nombre, tu
                        ciudad y tu carta para recibir la respuesta de Santa
                        Claus.
                      </p>
                    </div>
                  )
                ) : cargandoRecientes ? (
                  <div className="flex min-h-[340px] items-center justify-center text-sm text-[#5c463b]">
                    Revisando el saco de cartas recientes...
                  </div>
                ) : cartasRecientes.length === 0 ? (
                  <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#decbb0] bg-[#fcf5e8] p-8 text-center">
                    <span className="mb-3 text-4xl" aria-hidden="true">
                      📬
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#14532d]">
                      Aún no hay cartas en el buzón
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-[#5c463b]">
                      Sé la primera persona en enviar una carta al Polo Norte
                      hoy.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {cartasRecientes.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-2xl border border-[#e3d2ba] bg-[#fffdf8] p-4 transition hover:border-[#d97706]"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-[#14532d]">
                              {item.nombre}{" "}
                              <span className="font-normal text-[#5c463b]">
                                desde {item.ciudad}
                              </span>
                            </p>
                            <p className="text-xs text-[#7a6355]">
                              {formatearFecha(item.createdAt)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setPostalActual(item);
                              setTabActiva("postal");
                            }}
                            className="rounded-lg border border-[#14532d]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#14532d] transition hover:bg-[#14532d] hover:text-white"
                          >
                            Ver postal
                          </button>
                        </div>
                        <p className="mt-2 line-clamp-2 text-sm text-[#3d2c23]">
                          {item.carta ? `“${item.carta}”` : item.respuesta}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
