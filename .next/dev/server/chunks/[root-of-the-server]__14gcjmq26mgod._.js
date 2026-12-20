module.exports=["[project]/src/app/api/carta/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$santa$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/santa.ts [app-route] (ecmascript)");
;
;
async function GET() {
    const cartas = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$santa$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["obtenerCartasRecientes"])();
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        cartas
    }, {
        status: 200,
        headers: {
            "Cache-Control": "no-store"
        }
    });
}
async function POST(request) {
    let body;
    try {
        body = await request.json();
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "El cuerpo de la solicitud debe ser un JSON válido."
        }, {
            status: 400
        });
    }
    if (!body || typeof body !== "object") {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Datos inválidos para enviar la carta."
        }, {
            status: 400
        });
    }
    const raw = body;
    const nombre = typeof raw.nombre === "string" ? raw.nombre.trim() : "";
    const ciudad = typeof raw.ciudad === "string" ? raw.ciudad.trim() : "";
    const carta = typeof raw.carta === "string" ? raw.carta.trim() : "";
    if (!nombre || !ciudad || !carta) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Por favor completa tu nombre, tu ciudad y tu carta para Santa antes de enviarla."
        }, {
            status: 400
        });
    }
    if (carta.length > __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$santa$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MAX_CARTA_LENGTH"]) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: `Tu carta no puede superar los ${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$santa$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MAX_CARTA_LENGTH"]} caracteres (actualmente tiene ${carta.length}).`
        }, {
            status: 400
        });
    }
    const registro = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$santa$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["guardarCarta"])({
        nombre,
        ciudad,
        carta
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        carta: registro
    }, {
        status: 201
    });
}
}),"[project]/src/lib/santa.ts [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MAX_CARTA_LENGTH",
    ()=>MAX_CARTA_LENGTH,
    "generarRespuesta",
    ()=>generarRespuesta,
    "guardarCarta",
    ()=>guardarCarta,
    "obtenerCartasRecientes",
    ()=>obtenerCartasRecientes
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/genai/dist/node/index.mjs [app-route] (ecmascript)");
;
const MAX_CARTA_LENGTH = 500;
const MAX_CARTAS_EN_MEMORIA = 50;
const DEFAULT_LOCATION = "global";
const DEFAULT_MODEL = "gemini-3-flash-preview";
const ESCENAS_POLO_NORTE = [
    "mientras horneas galletas de jengibre con la Sra. Claus",
    "mientras calibras los cascabeles y el mapa mágico del trineo",
    "mientras un elfo travieso se enreda con las luces del taller",
    "frente a la chimenea con una taza de chocolate caliente mientras nieva afuera",
    "mientras consientes a Rodolfo con zanahorias mágicas antes del despegue",
    "en medio de montañas de sobres de colores en la oficina postal del Polo Norte",
    "mientras pruebas nuevos juguetes ecológicos hechos por los elfos",
    "observando las auroras boreales brillar sobre el techo del taller"
];
const SALUDOS_RESPALDO = [
    (nombre, ciudad)=>`¡Jo, jo, jo! ¡Qué alegría saludarte, ${nombre}, hasta la vibrante ciudad de ${ciudad}!`,
    (nombre, ciudad)=>`¡Feliz Navidad, ${nombre}! Qué emoción recibir tu carta desde ${ciudad}.`,
    (nombre, ciudad)=>`¡Hola, ${nombre}! Un abrazo gigante lleno de nieve mágica hasta ${ciudad}.`
];
const CENTROS_RESPALDO = [
    (ciudad)=>`Muchas gracias por tu carta; llegó justo mientras los elfos preparaban el trineo con Rodolfo al frente. Siempre disfruto sobrevolar ${ciudad} porque su gente y su ambiente iluminan la Nochebuena.`,
    (ciudad)=>`Agradezco muchísimo tus palabras; en el taller todos sonrieron al leerlas mientras pulíamos los cascabeles del trineo y cuidábamos a Rodolfo. Pasar por los cielos de ${ciudad} siempre es una de mis paradas favoritas.`,
    (ciudad)=>`Tu mensaje nos llenó de entusiasmo en el Polo Norte; entre risas de los elfos y ensayos de vuelo con Rodolfo, recordé lo especial que es visitar ${ciudad} cada Navidad.`
];
const DESPEDIDAS_RESPALDO = [
    "Para este 2027 te deseo muchísimo éxito y estoy seguro de que todo irá muy bien: sigue aprendiendo de tecnología para crear cosas increíbles, cuida nuestro medio ambiente y esfuérzate por ser mejor persona cada día.",
    "Al recibir el 2027, confía en que todo saldrá bien y tendrás grandes éxitos; no dejes de aprender sobre tecnología, proteger el medio ambiente y ser mejor persona cada día.",
    "Te auguro un 2027 maravilloso y lleno de logros; todo irá bien si sigues curioso por aprender de tecnología, cuidando con amor el medio ambiente y buscando ser mejor persona cada día."
];
const SYSTEM_INSTRUCTION_SANTA = `Eres Santa Claus respondiendo cartas desde el Polo Norte.
Tono: cálido, mágico, cercano, amigable y lleno de espíritu navideño.
Reglas:
- Responde en el mismo idioma en que esté escrita la carta del usuario (español por defecto).
- Llama al remitente por su nombre.
- Sé breve (máximo 2 párrafos) y menciona algún detalle específico de lo que pidió o contó en su carta.
- Da respuestas animadas y originales (variando según la escena del Polo Norte indicada) haciendo un comentario cálido o curioso de la ciudad desde donde envían la carta, e integrando algún detalle del Polo Norte (los elfos, Rodolfo o el trineo).
- En la despedida (al final del segundo párrafo), desea mucho éxito para el 2027 asegurando que todo irá bien, animando y recordando que deben aprender de tecnología, cuidar el medio ambiente y ser mejores personas cada día.`;
function elegirAleatorio(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
}
function generarRespuestaPlantilla({ nombre, ciudad }) {
    const saludo = elegirAleatorio(SALUDOS_RESPALDO)(nombre, ciudad);
    const centro = elegirAleatorio(CENTROS_RESPALDO)(ciudad);
    const despedida = elegirAleatorio(DESPEDIDAS_RESPALDO);
    return `${saludo}\n\n${centro}\n\n${despedida}`;
}
async function generarRespuesta({ nombre, ciudad, carta }) {
    const project = process.env.GOOGLE_CLOUD_PROJECT?.trim();
    const location = process.env.GOOGLE_CLOUD_LOCATION?.trim() || DEFAULT_LOCATION;
    const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
    if (!project) {
        console.warn("[santa] GOOGLE_CLOUD_PROJECT no está definido; usando plantilla de respaldo.");
        return generarRespuestaPlantilla({
            nombre,
            ciudad,
            carta
        });
    }
    try {
        const ai = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$genai$2f$dist$2f$node$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenAI"]({
            vertexai: true,
            project,
            location
        });
        const escena = elegirAleatorio(ESCENAS_POLO_NORTE);
        const prompt = `Escena del momento en el Polo Norte: estás respondiendo ${escena}.
Remitente: ${nombre}
Ciudad: ${ciudad}
Carta:
${carta}`;
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                systemInstruction: SYSTEM_INSTRUCTION_SANTA,
                temperature: 1.0,
                topP: 0.95
            }
        });
        const texto = response.text?.trim();
        if (!texto) {
            console.warn("[santa] Vertex AI devolvió una respuesta vacía; usando plantilla de respaldo.");
            return generarRespuestaPlantilla({
                nombre,
                ciudad,
                carta
            });
        }
        return texto;
    } catch (error) {
        console.warn("[santa] Error al llamar a Vertex AI; usando plantilla de respaldo:", error);
        return generarRespuestaPlantilla({
            nombre,
            ciudad,
            carta
        });
    }
}
const globalForSanta = globalThis;
function obtenerAlmacen() {
    if (!globalForSanta.__cartasSanta) {
        globalForSanta.__cartasSanta = [];
    }
    return globalForSanta.__cartasSanta;
}
async function guardarCarta(input) {
    const respuesta = await generarRespuesta(input);
    const registro = {
        id: crypto.randomUUID(),
        nombre: input.nombre,
        ciudad: input.ciudad,
        carta: input.carta,
        respuesta,
        fecha: new Date().toISOString()
    };
    const almacen = obtenerAlmacen();
    almacen.unshift(registro);
    if (almacen.length > MAX_CARTAS_EN_MEMORIA) {
        almacen.length = MAX_CARTAS_EN_MEMORIA;
    }
    return registro;
}
function obtenerCartasRecientes() {
    return [
        ...obtenerAlmacen()
    ];
}
}),"[externals]/buffer [external] (buffer, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),"[externals]/child_process [external] (child_process, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/events [external] (events, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),"[externals]/fs [external] (fs, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),"[externals]/fs/promises [external] (fs/promises, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),"[externals]/http [external] (http, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),"[externals]/https [external] (https, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),"[externals]/net [external] (net, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/module-loading/track-module-loading.external.js [external] (next/dist/server/app-render/module-loading/track-module-loading.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/module-loading/track-module-loading.external.js", () => require("next/dist/server/app-render/module-loading/track-module-loading.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/node:stream/promises [external] (node:stream/promises, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream/promises", () => require("node:stream/promises"));

module.exports = mod;
}),"[externals]/os [external] (os, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),"[externals]/process [external] (process, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),"[externals]/querystring [external] (querystring, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("querystring", () => require("querystring"));

module.exports = mod;
}),"[externals]/stream [external] (stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),"[externals]/tls [external] (tls, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),"[externals]/url [external] (url, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),"[externals]/util [external] (util, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),"[externals]/zlib [external] (zlib, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__14gcjmq26mgod._.js.map