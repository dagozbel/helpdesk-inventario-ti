const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/inventarioController');
const { authMiddleware, autorizar } = require('../middleware/authMiddleware');

router.use(authMiddleware);

/**
 * @openapi
 * /inventario:
 *   get:
 *     summary: Listar todos los activos tecnologicos
 *     tags: [Inventario]
 *     responses:
 *       200: { description: Lista de activos }
 */
router.get('/', autorizar('admin_ti', 'tecnico'), ctrl.getAll);

/**
 * @openapi
 * /inventario/usuario/{usuarioId}:
 *   get:
 *     summary: Activos asignados a un usuario
 *     tags: [Inventario]
 *     parameters:
 *       - in: path
 *         name: usuarioId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Activos del usuario }
 */
router.get('/usuario/:usuarioId', ctrl.getByUsuario);

/**
 * @openapi
 * /inventario:
 *   post:
 *     summary: Registrar un nuevo activo tecnologico
 *     tags: [Inventario]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/Activo' }
 *     responses:
 *       201: { description: Activo registrado }
 */
router.post('/', autorizar('admin_ti'), ctrl.create);

/**
 * @openapi
 * /inventario/{id}:
 *   put:
 *     summary: Actualizar un activo (reasignacion, estado, etc.)
 *     tags: [Inventario]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Activo actualizado }
 */
router.put('/:id', autorizar('admin_ti'), ctrl.update);

/**
 * @openapi
 * /inventario/{id}:
 *   delete:
 *     summary: Dar de baja un activo
 *     tags: [Inventario]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Activo eliminado }
 */
router.delete('/:id', autorizar('admin_ti'), ctrl.remove);

module.exports = router;
