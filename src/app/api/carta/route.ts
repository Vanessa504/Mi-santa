import { NextResponse } from "next/server";
import { guardarCartaEnFirestore } from "@/lib/firestore";
import { generarRespuesta, MAX_CARTA_LENGTH } from "@/lib/santa";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser un JSON válido." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Datos inválidos para enviar la carta." },
      { status: 400 }
    );
  }

  const raw = body as Record<string, unknown>;
  const nombre = typeof raw.nombre === "string" ? raw.nombre.trim() : "";
  const ciudad = typeof raw.ciudad === "string" ? raw.ciudad.trim() : "";
  const carta = typeof raw.carta === "string" ? raw.carta.trim() : "";
  const sePortoBien =
    raw.sePortoBien === "si" || raw.sePortoBien === "no"
      ? raw.sePortoBien
      : null;

  if (!nombre || !ciudad || !carta) {
    return NextResponse.json(
      {
        error:
          "Por favor completa tu nombre, tu ciudad y tu carta para Santa antes de enviarla.",
      },
      { status: 400 }
    );
  }

  if (!sePortoBien) {
    return NextResponse.json(
      {
        error: "Por favor indica si te portaste bien este año (Sí o No).",
      },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_LENGTH) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres (actualmente tiene ${carta.length}).`,
      },
      { status: 400 }
    );
  }

  const respuesta = await generarRespuesta({
    nombre,
    ciudad,
    carta,
    sePortoBien,
  });

  // Si Firestore falla, guardarCartaEnFirestore registra el error y devuelve null;
  // aun así devolvemos la respuesta de Santa al usuario.
  const guardado = await guardarCartaEnFirestore({
    nombre,
    ciudad,
    carta,
    respuesta,
    sePortoBien,
  });

  const registro = {
    id: guardado?.id ?? crypto.randomUUID(),
    nombre,
    ciudad,
    carta,
    respuesta,
    createdAt: guardado?.createdAt ?? new Date().toISOString(),
  };

  return NextResponse.json({ carta: registro }, { status: 201 });
}
