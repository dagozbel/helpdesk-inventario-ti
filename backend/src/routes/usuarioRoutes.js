const express = require('express');
const router  = express.Router();
const Usuario = require('../models/Usuario');
const { authMiddleware, autorizar } = require('../middleware/authMiddleware');

router.use(authMiddleware);

// GET /api/usuarios  (solo admin_ti)
router.get('/', autorizar('admin_ti'), async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      attributes: { exclude: ['password'] },
      order: [['nombre', 'ASC']],
    });
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/usuarios/tecnicos  (para asignar tickets)
router.get('/tecnicos', autorizar('admin_ti', 'tecnico'), async (req, res) => {
  try {
    const tecnicos = await Usuario.findAll({
      where: { rol: ['tecnico', 'admin_ti'], activo: true },
      attributes: ['id', 'nombre', 'email', 'rol'],
    });
    res.json(tecnicos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
