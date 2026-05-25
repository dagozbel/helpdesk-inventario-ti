const express = require('express');
const router  = express.Router();
const { register, login, me } = require('../controllers/authController');
const { authMiddleware }      = require('../middleware/authMiddleware');

/**
 * @openapi
 * /auth/register:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     tags: [Autenticacion]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, email, password]
 *             properties:
 *               nombre:   { type: string, example: "Juan Perez" }
 *               email:    { type: string, example: "juan@empresa.com" }
 *               password: { type: string, example: "miPassword123" }
 *               rol:
 *                 type: string
 *                 enum: [usuario_final, tecnico, admin_ti]
 *                 default: usuario_final
 *     responses:
 *       201: { description: Usuario registrado, content: { application/json: { schema: { $ref: '#/components/schemas/Usuario' } } } }
 *       409: { description: El correo ya existe }
 */
router.post('/register', register);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Iniciar sesion y obtener token JWT
 *     tags: [Autenticacion]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:    { type: string, example: "juan@empresa.com" }
 *               password: { type: string, example: "miPassword123" }
 *     responses:
 *       200: { description: Login exitoso, content: { application/json: { schema: { type: object, properties: { token: { type: string }, usuario: { $ref: '#/components/schemas/Usuario' } } } } } }
 *       401: { description: Credenciales incorrectas }
 */
router.post('/login', login);

/**
 * @openapi
 * /auth/me:
 *   get:
 *     summary: Obtener datos del usuario autenticado
 *     tags: [Autenticacion]
 *     responses:
 *       200: { description: Datos del usuario }
 *       401: { description: No autorizado }
 */
router.get('/me', authMiddleware, me);

module.exports = router;
