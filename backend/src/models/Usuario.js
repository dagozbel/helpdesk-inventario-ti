const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');

/**
 * @openapi
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       properties:
 *         id:          { type: integer }
 *         nombre:      { type: string }
 *         email:       { type: string, format: email }
 *         rol:
 *           type: string
 *           enum: [usuario_final, tecnico, admin_ti]
 *         activo:      { type: boolean }
 */
const Usuario = sequelize.define('Usuario', {
  nombre:   { type: DataTypes.STRING(100), allowNull: false },
  email:    { type: DataTypes.STRING(150), allowNull: false, unique: true,
              validate: { isEmail: true } },
  password: { type: DataTypes.STRING(255), allowNull: false },
  rol:      { type: DataTypes.ENUM('usuario_final', 'tecnico', 'admin_ti'),
              defaultValue: 'usuario_final' },
  activo:   { type: DataTypes.BOOLEAN, defaultValue: true },
}, {
  tableName: 'usuarios',
  timestamps: true,
  hooks: {
    beforeCreate: async (usuario) => {
      usuario.password = await bcrypt.hash(usuario.password, 10);
    },
    beforeUpdate: async (usuario) => {
      if (usuario.changed('password')) {
        usuario.password = await bcrypt.hash(usuario.password, 10);
      }
    },
  },
});

Usuario.prototype.verificarPassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

module.exports = Usuario;
