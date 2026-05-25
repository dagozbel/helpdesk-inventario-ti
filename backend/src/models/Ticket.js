const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Usuario = require('./Usuario');

/**
 * @openapi
 * components:
 *   schemas:
 *     Ticket:
 *       type: object
 *       required: [titulo, descripcion, prioridad]
 *       properties:
 *         id:          { type: integer }
 *         titulo:      { type: string, example: "Equipo no enciende" }
 *         descripcion: { type: string }
 *         estado:
 *           type: string
 *           enum: [abierto, en_progreso, resuelto, cerrado]
 *         prioridad:
 *           type: string
 *           enum: [baja, media, alta, critica]
 *         categoria:   { type: string }
 *         usuarioId:   { type: integer }
 *         tecnicoId:   { type: integer, nullable: true }
 */
const Ticket = sequelize.define('Ticket', {
  titulo:      { type: DataTypes.STRING(200), allowNull: false },
  descripcion: { type: DataTypes.TEXT,        allowNull: false },
  estado:      { type: DataTypes.ENUM('abierto','en_progreso','resuelto','cerrado'),
                 defaultValue: 'abierto' },
  prioridad:   { type: DataTypes.ENUM('baja','media','alta','critica'),
                 defaultValue: 'media' },
  categoria:   { type: DataTypes.STRING(100) },
  comentariosCierre: { type: DataTypes.TEXT },
  fechaCierre: { type: DataTypes.DATE },
}, {
  tableName: 'tickets',
  timestamps: true,
});

// Relaciones
Ticket.belongsTo(Usuario, { as: 'usuario',  foreignKey: 'usuarioId' });
Ticket.belongsTo(Usuario, { as: 'tecnico',  foreignKey: 'tecnicoId' });
Usuario.hasMany(Ticket,   { as: 'tickets',  foreignKey: 'usuarioId' });

module.exports = Ticket;
