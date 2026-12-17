const { DataTypes, ValidationError, ValidationErrorItem } = require('sequelize');
const { randomBytes, scrypt } = require('node:crypto');
const { promisify } = require('node:util');
const sequelize = require('../connection');

const hash = promisify(scrypt);

function checkNameLength(user) {
  if (typeof user.name !== 'string' || user.name.trim().length <= 2) {
    const message = 'Name must be longer than 2 characters.';
    throw new ValidationError(message, [new ValidationErrorItem(message, 'Validation error', 'name')]);
  }
}

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
  password: DataTypes.STRING,
  role: { type: DataTypes.ENUM('user', 'admin'), allowNull: false, defaultValue: 'user' }
}, {
  tableName: 'Users',
  validate: {
    checkPasswordLength() {
      if (typeof this.password !== 'string' || this.password.length <= 6) {
        throw new Error('Password must be longer than 6 characters.');
      }
    }
  },
  hooks: {
    beforeCreate: checkNameLength,
    async beforeSave(user) {
      if (!user.changed('password') || user.password == null) return;
      const salt = randomBytes(16).toString('hex');
      const key = await hash(user.password, salt, 64);
      user.password = `${salt}:${key.toString('hex')}`;
    }
  }
});

module.exports = User;
