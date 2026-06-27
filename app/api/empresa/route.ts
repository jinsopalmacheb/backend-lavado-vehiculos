import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    {
      empresa_id: 1,
      empresa: "Lavadora Vehicular Demo",
      ciudad: "Guayaquil",
      telefono: "0999999999",
      direccion: "Av. Principal",
    },
  ]);
}