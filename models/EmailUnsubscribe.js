const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EmailUnsubscribe = sequelize.define('EmailUnsubscribe', {
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  reason: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  source: {
    type: DataTypes.STRING(80),
    allowNull: true
  },
  unsubscribed_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
});

module.exports = EmailUnsubscribe;
