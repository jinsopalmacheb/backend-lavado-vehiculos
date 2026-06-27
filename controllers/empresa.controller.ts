import {
  listarEmpresas,
  crearEmpresa,
  actualizarEmpresa,
  eliminarEmpresa,
} from "../dao/empresa.dao";

import { Empresa } from "../models/empresa.model";

export async function getEmpresasController() {
  return await listarEmpresas();
}

export async function postEmpresaController(data: Empresa) {
  return await crearEmpresa(data);
}

export async function putEmpresaController(id: number, data: Empresa) {
  return await actualizarEmpresa(id, data);
}

export async function deleteEmpresaController(id: number) {
  return await eliminarEmpresa(id);
}