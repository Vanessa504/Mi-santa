import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";

const COLECCION_CARTAS = "cartas";

export interface CartaFirestoreInput {
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  sePortoBien: "si" | "no";
}

export interface CartaPublica {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  createdAt: string;
}

const globalForFirestore = globalThis as typeof globalThis & {
  __firestoreSanta?: Firestore;
};

function getFirestoreClient(): Firestore {
  if (!globalForFirestore.__firestoreSanta) {
    const projectId = process.env.GOOGLE_CLOUD_PROJECT?.trim();
    // Usa Application Default Credentials (ADC), sin API keys ni archivos JSON.
    globalForFirestore.__firestoreSanta = new Firestore(
      projectId ? { projectId } : undefined
    );
  }
  return globalForFirestore.__firestoreSanta;
}

function normalizarCreatedAt(valor: unknown): string {
  if (valor instanceof Timestamp) {
    return valor.toDate().toISOString();
  }
  if (valor && typeof valor === "object" && "toDate" in valor) {
    const maybeTs = valor as { toDate?: () => Date };
    if (typeof maybeTs.toDate === "function") {
      return maybeTs.toDate().toISOString();
    }
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date().toISOString();
}

/**
 * Guarda una carta en la colección `cartas` de Firestore.
 * Si ocurre un error, lo registra en logs y devuelve null sin interrumpir la respuesta de Santa.
 */
export async function guardarCartaEnFirestore({
  nombre,
  ciudad,
  carta,
  respuesta,
  sePortoBien,
}: CartaFirestoreInput): Promise<{ id: string; createdAt: string } | null> {
  try {
    const db = getFirestoreClient();
    const docRef = await db.collection(COLECCION_CARTAS).add({
      nombre,
      ciudad,
      carta,
      respuesta,
      sePortoBien,
      createdAt: FieldValue.serverTimestamp(),
    });

    return {
      id: docRef.id,
      createdAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("[firestore] Error al guardar la carta en Firestore:", error);
    return null;
  }
}

/**
 * Obtiene las cartas más recientes ordenadas por `createdAt` descendente,
 * proyectando id, nombre, ciudad, carta, respuesta y createdAt.
 */
export async function obtenerCartasFirestore(
  limite = 20
): Promise<CartaPublica[]> {
  try {
    const db = getFirestoreClient();
    const snapshot = await db
      .collection(COLECCION_CARTAS)
      .orderBy("createdAt", "desc")
      .limit(limite)
      .select("nombre", "ciudad", "carta", "respuesta", "createdAt")
      .get();

    return snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        carta: typeof data.carta === "string" ? data.carta : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt: normalizarCreatedAt(data.createdAt),
      };
    });
  } catch (error) {
    console.error("[firestore] Error al consultar cartas en Firestore:", error);
    throw error;
  }
}
