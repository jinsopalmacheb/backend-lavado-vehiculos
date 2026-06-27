import { NextResponse } from "next/server";
import {
  putEmpresaController,
  deleteEmpresaController,
} from "../../../../controllers/empresa.controller";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const data = await request.json();
    const empresa = await putEmpresaController(Number(params.id), data);
    return NextResponse.json(empresa);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const respuesta = await deleteEmpresaController(Number(params.id));
    return NextResponse.json(respuesta);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}