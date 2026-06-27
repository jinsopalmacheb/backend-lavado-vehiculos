import { pool } from "../lib/db";
import { Empresa } from "../models/empresa.model";

export async function listarEmpresas() {
  const result = await pool.query(
    "SELECT * FROM mod_vehiculos.mlv_empresa ORDER BY empresa_id"
  );

  return result.rows;
}

export async function crearEmpresa(data: Empresa) {
  const result = await pool.query(
    `INSERT INTO mod_vehiculos.mlv_empresa
     (empresa_id, empresa, ciudad, telefono, direccion)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [
      data.empresa_id,
      data.empresa,
      data.ciudad,
      data.telefono,
      data.direccion,
    ]
  );

  return result.rows[0];
}

export async function actualizarEmpresa(id: number, data: Empresa) {
  const result = await pool.query(
    `UPDATE mod_vehiculos.mlv_empresa
     SET empresa = $1,
         ciudad = $2,
         telefono = $3,
         direccion = $4
     WHERE empresa_id = $5
     RETURNING *`,
    [
      data.empresa,
      data.ciudad,
      data.telefono,
      data.direccion,
      id,
    ]
  );

  return result.rows[0];
}

export async function eliminarEmpresa(id: number) {
  await pool.query(
    "DELETE FROM mod_vehiculos.mlv_empresa WHERE empresa_id = $1",
    [id]
  );

  return {
    mensaje: "Empresa eliminada correctamente",
  };
}