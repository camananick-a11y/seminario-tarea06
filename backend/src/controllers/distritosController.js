// Controlador con la lógica de negocio, validaciones y paginación
const distritosModel = require('../models/distritosModel');

const distritosController = {

  // Lista distritos con paginación y búsqueda
  async listar(req, res) {
    try {
      const page   = Math.max(1, parseInt(req.query.page)  || 1);
      const limit  = Math.max(1, parseInt(req.query.limit) || 10);
      const search = (req.query.search || '').trim();

      const [data, totalRegistros] = await Promise.all([
        distritosModel.getAll(page, limit, search),
        distritosModel.getCount(search),
      ]);

      const totalPaginas = Math.ceil(totalRegistros / limit);

      res.json({
        data,
        paginaActual:   page,
        totalPaginas:   totalPaginas || 1,
        totalRegistros,
      });
    } catch (error) {
      console.error('[listar]', error);
      res.status(500).json({ error: 'Error al obtener los distritos', detalle: error.message });
    }
  },

  // Devuelve un único distrito por ID
  async obtenerPorId(req, res) {
    try {
      const { id } = req.params;
      const distrito = await distritosModel.getById(id);
      if (!distrito) {
        return res.status(404).json({ error: 'Distrito no encontrado' });
      }
      res.json(distrito);
    } catch (error) {
      console.error('[obtenerPorId]', error);
      res.status(500).json({ error: 'Error al obtener el distrito', detalle: error.message });
    }
  },

  // Crea un nuevo distrito con validación de campos
  async crear(req, res) {
    try {
      const { nom_dis, cod_postal } = req.body;

      if (!nom_dis || !nom_dis.trim())
        return res.status(400).json({ error: 'El nombre del distrito es requerido' });
      if (!cod_postal || !cod_postal.trim())
        return res.status(400).json({ error: 'El codigo postal es requerido' });

      const result = await distritosModel.create(nom_dis.trim(), cod_postal.trim());
      res.status(201).json({ message: 'Distrito creado exitosamente', id: result.insertId });
    } catch (error) {
      console.error('[crear]', error);
      res.status(500).json({ error: 'Error al crear el distrito', detalle: error.message });
    }
  },

  // Actualiza nombre y código postal de un distrito existente
  async actualizar(req, res) {
    try {
      const { id } = req.params;
      const { nom_dis, cod_postal } = req.body;

      if (!nom_dis || !nom_dis.trim())
        return res.status(400).json({ error: 'El nombre del distrito es requerido' });
      if (!cod_postal || !cod_postal.trim())
        return res.status(400).json({ error: 'El codigo postal es requerido' });

      const existente = await distritosModel.getById(id);
      if (!existente)
        return res.status(404).json({ error: 'Distrito no encontrado' });

      await distritosModel.update(id, nom_dis.trim(), cod_postal.trim());
      res.json({ message: 'Distrito actualizado exitosamente' });
    } catch (error) {
      console.error('[actualizar]', error);
      res.status(500).json({ error: 'Error al actualizar el distrito', detalle: error.message });
    }
  },

  // Elimina un distrito por ID verificando que exista
  async eliminar(req, res) {
    try {
      const { id } = req.params;

      const existente = await distritosModel.getById(id);
      if (!existente)
        return res.status(404).json({ error: 'Distrito no encontrado' });

      await distritosModel.delete(id);
      res.json({ message: 'Distrito eliminado exitosamente' });
    } catch (error) {
      console.error('[eliminar]', error);
      res.status(500).json({ error: 'Error al eliminar el distrito', detalle: error.message });
    }
  },
};

module.exports = distritosController;
