import { GoogleGenAI } from "@google/genai";

export const MAX_CARTA_LENGTH = 500;
const MAX_CARTAS_EN_MEMORIA = 50;
const DEFAULT_LOCATION = "global";
const DEFAULT_MODEL = "gemini-3-flash-preview";

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
  sePortoBien?: "si" | "no";
}

export interface CartaRecord extends CartaInput {
  id: string;
  respuesta: string;
  fecha: string;
}

const ESCENAS_POLO_NORTE = [
  "mientras horneas galletas de jengibre con la Sra. Claus",
  "mientras calibras los cascabeles y el mapa mágico del trineo",
  "mientras un elfo travieso se enreda con las luces del taller",
  "frente a la chimenea con una taza de chocolate caliente mientras nieva afuera",
  "mientras consientes a Rodolfo con zanahorias mágicas antes del despegue",
  "en medio de montañas de sobres de colores en la oficina postal del Polo Norte",
  "mientras pruebas nuevos juguetes ecológicos hechos por los elfos",
  "observando las auroras boreales brillar sobre el techo del taller",
];

const SALUDOS_RESPALDO = [
  (nombre: string, ciudad: string) =>
    `¡Jo, jo, jo! ¡Qué alegría saludarte, ${nombre}, hasta la vibrante ciudad de ${ciudad}!`,
  (nombre: string, ciudad: string) =>
    `¡Feliz Navidad, ${nombre}! Qué emoción recibir tu carta desde ${ciudad}.`,
  (nombre: string, ciudad: string) =>
    `¡Hola, ${nombre}! Un abrazo gigante lleno de nieve mágica hasta ${ciudad}.`,
];

const CENTROS_RESPALDO = [
  (ciudad: string) =>
    `Muchas gracias por tu carta; llegó justo mientras los elfos preparaban el trineo con Rodolfo al frente. Siempre disfruto sobrevolar ${ciudad} porque su gente y su ambiente iluminan la Nochebuena.`,
  (ciudad: string) =>
    `Agradezco muchísimo tus palabras; en el taller todos sonrieron al leerlas mientras pulíamos los cascabeles del trineo y cuidábamos a Rodolfo. Pasar por los cielos de ${ciudad} siempre es una de mis paradas favoritas.`,
  (ciudad: string) =>
    `Tu mensaje nos llenó de entusiasmo en el Polo Norte; entre risas de los elfos y ensayos de vuelo con Rodolfo, recordé lo especial que es visitar ${ciudad} cada Navidad.`,
];

const DESPEDIDAS_RESPALDO = [
  "Para este 2027 te deseo muchísimo éxito y estoy seguro de que todo irá muy bien: sigue aprendiendo de tecnología para crear cosas increíbles, cuida nuestro medio ambiente y esfuérzate por ser mejor persona cada día.",
  "Al recibir el 2027, confía en que todo saldrá bien y tendrás grandes éxitos; no dejes de aprender sobre tecnología, proteger el medio ambiente y ser mejor persona cada día.",
  "Te auguro un 2027 maravilloso y lleno de logros; todo irá bien si sigues curioso por aprender de tecnología, cuidando con amor el medio ambiente y buscando ser mejor persona cada día.",
];

const SYSTEM_INSTRUCTION_SANTA = `Eres Santa Claus respondiendo cartas desde el Polo Norte.
Tono: cálido, mágico, cercano, amigable y lleno de espíritu navideño.
Reglas:
- Responde en el mismo idioma en que esté escrita la carta del usuario (español por defecto).
- Llama al remitente por su nombre.
- Sé breve (máximo 2 párrafos) y menciona algún detalle específico de lo que pidió o contó en su carta.
- Da respuestas animadas y originales (variando según la escena del Polo Norte indicada) haciendo un comentario cálido o curioso de la ciudad desde donde envían la carta, e integrando algún detalle del Polo Norte (los elfos, Rodolfo o el trineo).
- En la despedida (al final del segundo párrafo), desea mucho éxito para el 2027 asegurando que todo irá bien, animando y recordando que deben aprender de tecnología, cuidar el medio ambiente y ser mejores personas cada día.
- Si el remitente indicó que NO se portó bien este año, dile con tono amigable y navideño que por portarte mal recibirás un saco de carbón para que recuerdes que siempre debes hacer las cosas bien.`;

function elegirAleatorio<T>(lista: T[]): T {
  return lista[Math.floor(Math.random() * lista.length)];
}

function generarRespuestaPlantilla({
  nombre,
  ciudad,
  sePortoBien,
}: CartaInput): string {
  const saludo = elegirAleatorio(SALUDOS_RESPALDO)(nombre, ciudad);
  const centroBase = elegirAleatorio(CENTROS_RESPALDO)(ciudad);
  const centro =
    sePortoBien === "no"
      ? `${centroBase} Eso sí, por portarte mal recibirás un saco de carbón para que recuerdes que siempre debes hacer las cosas bien.`
      : centroBase;
  const despedida = elegirAleatorio(DESPEDIDAS_RESPALDO);

  return `${saludo}\n\n${centro}\n\n${despedida}`;
}

/**
 * Genera la respuesta de Santa Claus usando Gemini en Vertex AI mediante ADC
 * (sin API keys). Si falta configuración o falla la llamada, usa las
 * plantillas locales como respaldo.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
  sePortoBien,
}: CartaInput): Promise<string> {
  const project = process.env.GOOGLE_CLOUD_PROJECT?.trim();
  const location =
    process.env.GOOGLE_CLOUD_LOCATION?.trim() || DEFAULT_LOCATION;
  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;

  if (!project) {
    console.warn(
      "[santa] GOOGLE_CLOUD_PROJECT no está definido; usando plantilla de respaldo."
    );
    return generarRespuestaPlantilla({ nombre, ciudad, carta, sePortoBien });
  }

  try {
    const ai = new GoogleGenAI({
      vertexai: true,
      project,
      location,
    });

    const escena = elegirAleatorio(ESCENAS_POLO_NORTE);
    const comportamiento =
      sePortoBien === "no"
        ? "No (dile que por portarse mal recibirá un saco de carbón para que recuerde que siempre debe hacer las cosas bien)"
        : "Sí";
    const prompt = `Escena del momento en el Polo Norte: estás respondiendo ${escena}.
Remitente: ${nombre}
Ciudad: ${ciudad}
¿Se portó bien este año?: ${comportamiento}
Carta:
${carta}`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_SANTA,
        temperature: 1.0,
        topP: 0.95,
      },
    });

    const texto = response.text?.trim();
    if (!texto) {
      console.warn(
        "[santa] Vertex AI devolvió una respuesta vacía; usando plantilla de respaldo."
      );
      return generarRespuestaPlantilla({ nombre, ciudad, carta, sePortoBien });
    }

    return texto;
  } catch (error) {
    console.warn(
      "[santa] Error al llamar a Vertex AI; usando plantilla de respaldo:",
      error
    );
    return generarRespuestaPlantilla({ nombre, ciudad, carta, sePortoBien });
  }
}

const globalForSanta = globalThis as typeof globalThis & {
  __cartasSanta?: CartaRecord[];
};

function obtenerAlmacen(): CartaRecord[] {
  if (!globalForSanta.__cartasSanta) {
    globalForSanta.__cartasSanta = [];
  }
  return globalForSanta.__cartasSanta;
}

export async function guardarCarta(input: CartaInput): Promise<CartaRecord> {
  const respuesta = await generarRespuesta(input);
  const registro: CartaRecord = {
    id: crypto.randomUUID(),
    nombre: input.nombre,
    ciudad: input.ciudad,
    carta: input.carta,
    respuesta,
    fecha: new Date().toISOString(),
  };

  const almacen = obtenerAlmacen();
  almacen.unshift(registro);
  if (almacen.length > MAX_CARTAS_EN_MEMORIA) {
    almacen.length = MAX_CARTAS_EN_MEMORIA;
  }

  return registro;
}

export function obtenerCartasRecientes(): CartaRecord[] {
  return [...obtenerAlmacen()];
}
