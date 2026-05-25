const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const Usuario = require('./Usuario');

/**
 * @openapi
 * components:
 *   schemas:
 *     Activo:
 *       type: object
 *       required: [nombre, tipo, serial]
 *       properties:
 *         id:          { type: integer }
 *         nombre:      { type: string, example: "Laptop Dell Latitude 5520" }
 *         tipo:
 *           type: string
 *           enum: [laptop, desktop, monitor, impresora, telefono, otro]
 *         serial:      { type: string }
 *         marca:       { type: string }
 *         modelo:      { type: string }
 *         estado:
 *           type: string
 *           enum: [activo, mantenimiento, dado_de_baja]
 *         usuarioId:   { type: integer, nullable: true }
 *         fechaAsignacion: { type: string, format: date }
 */
const Activo = sequelize.define('Activo', {
  nombre:          { type: DataTypes.STRING(200), allowNull: false },
  tipo:            { type: DataTypes.ENUM('laptop','desktop','monitor','impresora','telefono','otro'),
                     allowNull: false },
  serial:          { type: DataTypes.STRING(100), allowNull: false, unique: true },
  marca:           { type: DataTypes.STRING(100) },
  modelo:          { type: DataTypes.STRING(100) },
  especificaciones:{ type: DataTypes.JSONB },       // CPU, RAM, disco, etc.
  estado:          { type: DataTypes.ENUM('activo','mantenimiento','dado_de_baja'),
                     defaultValue: 'activo' },
  fechaAsignacion: { type: DataTypes.DATEONLY },
  notas:           { type: DataTypes.TEXT },
}, {
  tableName: 'activos',
  timestamps: true,
});

// Relacion: un activo puede estar asignado a un usuario
Activo.belongsTo(Usuario, { as: 'asignadoA', foreignKey: 'usuarioId', constraints: false });
Usuario.hasMany(Activo,   { as: 'activos',   foreignKey: 'usuarioId' });

module.exports = Activo;
