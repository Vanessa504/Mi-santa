export function NavidadDecoracion() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Guirnalda superior de ramas de pino */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 h-28 w-full sm:h-36"
      >
        <defs>
          <linearGradient id="pinoGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a3b22" />
            <stop offset="100%" stopColor="#166534" />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L1440,0 L1440,42 Q1320,88 1200,52 Q1080,94 960,48 Q840,92 720,46 Q600,92 480,48 Q360,94 240,52 Q120,88 0,42 Z"
          fill="url(#pinoGrad)"
          opacity="0.92"
        />
        <path
          d="M0,0 L1440,0 L1440,26 Q1350,62 1260,34 Q1150,68 1040,30 Q920,66 800,28 Q680,68 560,30 Q440,66 320,30 Q200,66 90,32 L0,26 Z"
          fill="#1f7a44"
          opacity="0.85"
        />
      </svg>

      {/* Regalo rojo con lazo dorado (esquina superior izquierda) */}
      <svg
        viewBox="0 0 120 120"
        className="absolute -top-2 -left-2 h-24 w-24 -rotate-12 drop-shadow-xl sm:top-2 sm:left-4 sm:h-28 sm:w-28"
      >
        <rect x="16" y="24" width="88" height="80" rx="10" fill="#dc2626" />
        <rect x="52" y="24" width="16" height="80" fill="#f59e0b" />
        <rect x="16" y="56" width="88" height="16" fill="#f59e0b" />
        <path
          d="M60,26 C40,6 24,18 42,28 C26,38 42,46 60,30 C78,46 94,38 78,28 C96,18 80,6 60,26 Z"
          fill="#fbbf24"
        />
      </svg>

      {/* Regalo rayado con lazo rojo (esquina superior derecha) */}
      <svg
        viewBox="0 0 120 120"
        className="absolute -top-2 -right-2 h-24 w-24 rotate-12 drop-shadow-xl sm:top-2 sm:right-4 sm:h-28 sm:w-28"
      >
        <rect x="16" y="24" width="88" height="80" rx="10" fill="#fffaf1" />
        <path
          d="M16,44 L104,44 M16,68 L104,68 M16,92 L104,92"
          stroke="#dc2626"
          strokeWidth="10"
        />
        <rect x="52" y="24" width="16" height="80" fill="#dc2626" />
        <rect x="16" y="56" width="88" height="16" fill="#dc2626" />
        <path
          d="M60,26 C40,6 24,18 42,28 C26,38 42,46 60,30 C78,46 94,38 78,28 C96,18 80,6 60,26 Z"
          fill="#ef4444"
        />
      </svg>

      {/* Esfera navideña roja colgante (izquierda) */}
      <svg
        viewBox="0 0 90 130"
        className="hidden sm:block absolute top-0 left-[20%] h-28 w-20 drop-shadow-lg"
      >
        <line x1="45" y1="0" x2="45" y2="34" stroke="#fde68a" strokeWidth="2.5" />
        <rect x="37" y="30" width="16" height="10" rx="3" fill="#f59e0b" />
        <circle cx="45" cy="76" r="34" fill="#b91c1c" />
        <circle cx="34" cy="64" r="9" fill="#ef4444" opacity="0.55" />
        <path
          d="M45,56 L45,96 M25,76 L65,76 M31,62 L59,90 M59,62 L31,90"
          stroke="#fde68a"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Esfera dorada y blanca colgante (derecha) */}
      <svg
        viewBox="0 0 90 130"
        className="hidden sm:block absolute top-0 right-[20%] h-28 w-20 drop-shadow-lg"
      >
        <line x1="45" y1="0" x2="45" y2="30" stroke="#fde68a" strokeWidth="2.5" />
        <rect x="37" y="26" width="16" height="10" rx="3" fill="#fbbf24" />
        <circle cx="45" cy="72" r="34" fill="#f59e0b" />
        <path
          d="M15,62 Q45,50 75,62 M12,78 Q45,66 78,78 M19,92 Q45,82 71,92"
          fill="none"
          stroke="#fffaf1"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>

      {/* Estrella dorada superior */}
      <svg
        viewBox="0 0 80 80"
        className="hidden md:block absolute top-2 left-[12%] h-14 w-14 -rotate-12 drop-shadow-[0_0_12px_rgba(253,224,71,0.7)]"
      >
        <polygon
          points="40,4 50,28 76,30 56,47 62,73 40,59 18,73 24,47 4,30 30,28"
          fill="#fbbf24"
        />
      </svg>

      {/* Copo de nieve dorado grande */}
      <svg
        viewBox="0 0 100 100"
        className="hidden lg:block absolute top-14 right-[11%] h-20 w-20 rotate-12 opacity-90 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]"
      >
        <g stroke="#fbbf24" strokeWidth="4" strokeLinecap="round">
          <line x1="50" y1="8" x2="50" y2="92" />
          <line x1="8" y1="50" x2="92" y2="50" />
          <line x1="20" y1="20" x2="80" y2="80" />
          <line x1="80" y1="20" x2="20" y2="80" />
          <polyline points="40,18 50,28 60,18" fill="none" />
          <polyline points="40,82 50,72 60,82" fill="none" />
          <polyline points="18,40 28,50 18,60" fill="none" />
          <polyline points="82,40 72,50 82,60" fill="none" />
        </g>
      </svg>

      {/* Bastón de caramelo izquierdo */}
      <svg
        viewBox="0 0 80 120"
        className="hidden xl:block absolute top-[44%] left-4 h-24 w-16 -rotate-12 opacity-90 drop-shadow-lg"
      >
        <path
          d="M48,108 L48,40 C48,20 20,20 20,40"
          fill="none"
          stroke="#fffaf1"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M48,108 L48,40 C48,20 20,20 20,40"
          fill="none"
          stroke="#dc2626"
          strokeWidth="14"
          strokeDasharray="10 10"
          strokeLinecap="round"
        />
      </svg>

      {/* Bastón de caramelo y moño derecho */}
      <svg
        viewBox="0 0 110 120"
        className="hidden xl:block absolute top-[42%] right-4 h-24 w-24 rotate-12 opacity-95 drop-shadow-lg"
      >
        <path
          d="M42,106 L42,40 C42,20 68,20 68,40"
          fill="none"
          stroke="#fffaf1"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d="M42,106 L42,40 C42,20 68,20 68,40"
          fill="none"
          stroke="#dc2626"
          strokeWidth="13"
          strokeDasharray="10 10"
          strokeLinecap="round"
        />
        <path
          d="M66,76 C48,60 40,86 62,86 C42,96 52,110 66,92 C80,110 90,96 70,86 C92,86 84,60 66,76 Z"
          fill="#ef4444"
        />
      </svg>

      {/* Copo dorado inferior izquierdo */}
      <svg
        viewBox="0 0 100 100"
        className="hidden md:block absolute bottom-6 left-6 h-20 w-20 -rotate-12 opacity-80"
      >
        <g stroke="#fbbf24" strokeWidth="4" strokeLinecap="round">
          <line x1="50" y1="8" x2="50" y2="92" />
          <line x1="8" y1="50" x2="92" y2="50" />
          <line x1="20" y1="20" x2="80" y2="80" />
          <line x1="80" y1="20" x2="20" y2="80" />
        </g>
      </svg>

      {/* Ramas de pino en esquinas inferiores */}
      <svg
        viewBox="0 0 240 120"
        className="absolute bottom-0 left-0 h-20 w-44 opacity-90 sm:h-24 sm:w-56"
      >
        <path
          d="M0,120 L0,30 Q60,55 110,85 Q165,92 220,120 Z"
          fill="#14532d"
        />
        <path d="M0,120 L0,60 Q50,80 140,120 Z" fill="#166534" />
      </svg>
      <svg
        viewBox="0 0 240 120"
        className="absolute right-0 bottom-0 h-20 w-44 -scale-x-100 opacity-90 sm:h-24 sm:w-56"
      >
        <path
          d="M0,120 L0,30 Q60,55 110,85 Q165,92 220,120 Z"
          fill="#14532d"
        />
        <path d="M0,120 L0,60 Q50,80 140,120 Z" fill="#166534" />
      </svg>
    </div>
  );
}
