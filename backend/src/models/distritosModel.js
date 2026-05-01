// Modelo con las consultas SQL para la tabla distritos
const pool = require('../config/db');

const distritosModel = {

  // Obtiene registros paginados con filtro multicriterio por ID, nombre o código postal
  async getAll(page = 1, limit = 10, search = '') {
    const offset     = (page - 1) * limit;
    const searchTerm = `%${search}%`;
    const [rows] = await pool.query(
      `SELECT id_dis, nom_dis, cod_postal
       FROM   distritos
       WHERE  CAST(id_dis AS CHAR) LIKE ?
          OR  nom_dis    LIKE ?
          OR  cod_postal LIKE ?
       ORDER  BY id_dis
       LIMIT  ? OFFSET ?`,
      [searchTerm, searchTerm, searchTerm, parseInt(limit), parseInt(offset)]
    );
    return rows;
  },

  // Devuelve el total de registros que coinciden con el filtro
  async getCount(search = '') {
    const searchTerm = `%${search}%`;
    const [rows] = await pool.query(
      `SELECT COUNT(*) AS total
       FROM   distritos
       WHERE  CAST(id_dis AS CHAR) LIKE ?
          OR  nom_dis    LIKE ?
          OR  cod_postal LIKE ?`,
      [searchTerm, searchTerm, searchTerm]
    );
    return rows[0].total;
  },

  // Obtiene un distrito por su ID
  async getById(id) {
    const [rows] = await pool.query(
      'SELECT id_dis, nom_dis, cod_postal FROM distritos WHERE id_dis = ?',
      [id]
    );
    return rows[0];
  },

  // Inserta un nuevo distrito
  async create(nom_dis, cod_postal) {
    const [result] = await pool.query(
      'INSERT INTO distritos (nom_dis, cod_postal) VALUES (?, ?)',
      [nom_dis, cod_postal]
    );
    return result;
  },

  // Actualiza nombre y código postal de un distrito existente
  async update(id, nom_dis, cod_postal) {
    const [result] = await pool.query(
      'UPDATE distritos SET nom_dis = ?, cod_postal = ? WHERE id_dis = ?',
      [nom_dis, cod_postal, id]
    );
    return result;
  },

  // Elimina un distrito por ID
  async delete(id) {
    const [result] = await pool.query(
      'DELETE FROM distritos WHERE id_dis = ?',
      [id]
    );
    return result;
  },
};

module.exports = distritosModel;
