const Activo  = require('../models/Activo');
const Usuario = require('../models/Usuario');

// GET /api/inventario
const getAll = async (req, res) => {
  try {
    const activos = await Activo.findAll({
      include: [{ model: Usuario, as: 'asignadoA', attributes: ['id','nombre','email'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json(activos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/inventario/usuario/:usuarioId
const getByUsuario = async (req, res) => {
  try {
    const activos = await Activo.findAll({
      where: { usuarioId: req.params.usuarioId },
      order: [['nombre', 'ASC']],
    });
    res.json(activos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/inventario
const create = async (req, res) => {
  try {
    const { nombre, tipo, serial, marca, modelo, especificaciones, usuarioId, notas } = req.body;
    const activo = await Activo.create({
      nombre, tipo, serial, marca, modelo, especificaciones, usuarioId, notas,
      fechaAsignacion: usuarioId ? new Date() : null,
    });
    res.status(201).json(activo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PUT /api/inventario/:id
const update = async (req, res) => {
  try {
    const activo = await Activo.findByPk(req.params.id);
    if (!activo) return res.status(404).json({ error: 'Activo no encontrado' });

    const { usuarioId } = req.body;
    // Si se reasigna a nuevo usuario, actualizar fecha de asignacion
    if (usuarioId && usuarioId !== activo.usuarioId) {
      req.body.fechaAsignacion = new Date();
    }

    await activo.update(req.body);
    res.json(activo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE /api/inventario/:id
const remove = async (req, res) => {
  try {
    const activo = await Activo.findByPk(req.params.id);
    if (!activo) return res.status(404).json({ error: 'Activo no encontrado' });
    await activo.destroy();
    res.json({ mensaje: 'Activo eliminado del inventario' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAll, getByUsuario, create, update, remove };
