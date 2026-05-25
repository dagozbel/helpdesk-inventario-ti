const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/ticketController');
const { authMiddleware, autorizar } = require('../middleware/authMiddleware');

// Todas las rutas requieren autenticacion
router.use(authMiddleware);

/**
 * @openapi
 * /tickets:
 *   get:
 *     summary: Listar tickets (filtrado por rol automaticamente)
 *     tags: [Tickets]
 *     responses:
 *       200: { description: Lista de tickets, content: { application/json: { schema: { type: array, items: { $ref: '#/components/schemas/Ticket' } } } } }
 */
router.get('/', ctrl.getAll);

/**
 * @openapi
 * /tickets:
 *   post:
 *     summary: Crear un nuevo ticket de soporte
 *     tags: [Tickets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [titulo, descripcion]
 *             properties:
 *               titulo:      { type: string, example: "Monitor no enciende" }
 *               descripcion: { type: string }
 *               prioridad:   { type: string, enum: [baja, media, alta, critica] }
 *               categoria:   { type: string, example: "Hardware" }
 *     responses:
 *       201: { description: Ticket creado }
 */
router.post('/', ctrl.create);

/**
 * @openapi
 * /tickets/{id}:
 *   get:
 *     summary: Obtener un ticket por ID
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Datos del ticket }
 *       404: { description: Ticket no encontrado }
 */
router.get('/:id', ctrl.getById);

/**
 * @openapi
 * /tickets/{id}/estado:
 *   patch:
 *     summary: Actualizar estado de un ticket
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               estado:            { type: string, enum: [abierto, en_progreso, resuelto, cerrado] }
 *               tecnicoId:         { type: integer }
 *               comentariosCierre: { type: string }
 *     responses:
 *       200: { description: Ticket actualizado }
 */
router.patch('/:id/estado', autorizar('tecnico', 'admin_ti'), ctrl.actualizarEstado);

/**
 * @openapi
 * /tickets/{id}:
 *   delete:
 *     summary: Eliminar un ticket (solo admin_ti)
 *     tags: [Tickets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Ticket eliminado }
 *       403: { description: Acceso denegado }
 */
router.delete('/:id', autorizar('admin_ti'), ctrl.remove);

module.exports = router;
