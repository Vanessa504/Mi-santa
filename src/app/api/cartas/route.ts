import { NextResponse } from "next/server";
import { obtenerCartasFirestore } from "@/lib/firestore";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cartas = await obtenerCartasFirestore(20);
    return NextResponse.json(
      { cartas },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("[api/cartas] Error al obtener cartas recientes:", error);
    return NextResponse.json(
      { error: "No se pudieron obtener las cartas recientes.", cartas: [] },
      { status: 500 }
    );
  }
}
