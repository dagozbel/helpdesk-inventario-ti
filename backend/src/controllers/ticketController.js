const Ticket  = require('../models/Ticket');
const Usuario = require('../models/Usuario');

// GET /api/tickets  (admin y tecnico ven todos; usuario_final solo los suyos)
const getAll = async (req, res) => {
  try {
    const where = req.usuario.rol === 'usuario_final'
      ? { usuarioId: req.usuario.id }
      : {};

    const tickets = await Ticket.findAll({
      where,
      include: [
        { model: Usuario, as: 'usuario', attributes: ['id','nombre','email'] },
        { model: Usuario, as: 'tecnico', attributes: ['id','nombre','email'] },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET /api/tickets/:id
const getById = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id, {
      include: [
        { model: Usuario, as: 'usuario', attributes: ['id','nombre','email'] },
        { model: Usuario, as: 'tecnico', attributes: ['id','nombre','email'] },
      ],
    });

    if (!ticket) return res.status(404).json({ error: 'Ticket no encontrado' });

    // Usuario final solo puede ver sus propios tickets
    if (req.usuario.rol === 'usuario_final' && ticket.usuarioId !== req.usuario.id) {
      return res.status(403).json({ error: 'Acceso denegado' });
    }

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// POST /api/tickets
const create = async (req, res) => {
  try {
    const { titulo, descripcion, prioridad, categoria } = req.body;
    const ticket = await Ticket.create({
      titulo, descripcion, prioridad, categoria,
      usuarioId: req.usuario.id,
    });
    res.status(201).json(ticket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PATCH /api/tickets/:id/estado
const actualizarEstado = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) return res.status(404).json({ error: 'Ticket no encontrado' });

    const { estado, tecnicoId, comentariosCierre } = req.body;
    const updates = { estado };

    if (tecnicoId)          updates.tecnicoId = tecnicoId;
    if (comentariosCierre)  updates.comentariosCierre = comentariosCierre;
    if (estado === 'cerrado' || estado === 'resuelto') {
      updates.fechaCierre = new Date();
    }

    await ticket.update(updates);
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE /api/tickets/:id  (solo admin_ti)
const remove = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) return res.status(404).json({ error: 'Ticket no encontrado' });
    await ticket.destroy();
    res.json({ mensaje: 'Ticket eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAll, getById, create, actualizarEstado, remove };
