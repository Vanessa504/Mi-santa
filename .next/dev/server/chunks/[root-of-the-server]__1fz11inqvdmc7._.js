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
    const registro = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$santa$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["guardarCarta"])({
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
const MAX_CARTA_LENGTH = 500;
const MAX_CARTAS_EN_MEMORIA = 50;
const PLANTILLAS_SANTA = [
    ({ nombre, ciudad })=>`¡Jo, jo, jo! Querido/a ${nombre} desde ${ciudad}:

Muchas gracias por tu hermosa carta; llegó directo a mi escritorio mientras caía una suave nevada sobre el Polo Norte. Los elfos del taller la leyeron con una sonrisa enorme y ya están revisando cada detalle con mucho cariño.

Esta noche estuve preparando el trineo junto a Rodolfo, cuya nariz brilla con más fuerza que nunca para iluminar el camino hacia ${ciudad}. Sigue conservando esa alegría e ilusión en tu corazón.

Con todo mi cariño navideño,
Santa Claus`,
    ({ nombre, ciudad })=>`¡Feliz Navidad, ${nombre}!

Qué alegría recibir tu carta desde ${ciudad}. Agradezco de corazón tus palabras; entre tantos sobres que llegan al Polo Norte, el tuyo iluminó toda la cabaña mientras los elfos envolvían los últimos paquetes.

Rodolfo y los demás renos ya están practicando el despegue del trineo, y no veo la hora de sobrevolar los cielos de ${ciudad} en Nochebuena. Gracias por mantener vivo el espíritu de estas fiestas.

Un abrazo gigante desde la nieve,
Santa Claus`,
    ({ nombre, ciudad })=>`Estimado/a ${nombre}, hasta ${ciudad}:

¡Jo, jo, jo! Te agradezco muchísimo por tomarte el tiempo de escribirme esta carta tan especial. Los elfos acaban de sellarla con polvo de estrellas y me pidieron que te enviara un saludo muy cálido desde el taller.

Mientras reviso las rutas del trineo en el mapa mágico, Rodolfo ya tiene lista su linterna roja para guiarnos sin perdernos rumbo a ${ciudad}. Que esta Navidad esté llena de paz, risas y momentos inolvidables junto a quienes más quieres.

Con afecto festivo,
Santa Claus`,
    ({ nombre, ciudad })=>`¡Hola, ${nombre} en ${ciudad}!

Tu carta llegó volando con el viento invernal y nos llenó de entusiasmo a todos aquí en el Polo Norte. Muchas gracias por compartir tus deseos conmigo; los elfos casi dejan caer las tazas de chocolate caliente de la emoción al leerla.

Estoy puliendo los cascabeles del trineo y consintiendo a Rodolfo con unas zanahorias mágicas para el gran viaje hacia ${ciudad}. Nunca dejes de creer en la magia de la bondad y de la Navidad.

Siempre tuyo en estas fiestas,
Santa Claus`
];
function generarRespuesta({ nombre, ciudad, carta }) {
    const semilla = (nombre.length * 7 + ciudad.length * 13 + carta.length * 3) % PLANTILLAS_SANTA.length;
    const indiceAleatorio = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
    const indice = (semilla + indiceAleatorio) % PLANTILLAS_SANTA.length;
    const plantilla = PLANTILLAS_SANTA[indice];
    return plantilla({
        nombre,
        ciudad,
        carta
    });
}
const globalForSanta = globalThis;
function obtenerAlmacen() {
    if (!globalForSanta.__cartasSanta) {
        globalForSanta.__cartasSanta = [];
    }
    return globalForSanta.__cartasSanta;
}
function guardarCarta(input) {
    const respuesta = generarRespuesta(input);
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
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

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
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1fz11inqvdmc7._.js.map