const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const WhatsAppLog = sequelize.define('WhatsAppLog', {
  lead_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  message_sent: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  },
  message_type: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'manual'
  },
  template_name: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: 'clicked'
  },
  provider: {
    type: DataTypes.STRING,
    allowNull: true
  },
  recipient_phone: {
    type: DataTypes.STRING,
    allowNull: true
  },
  http_status: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  error_code: {
    type: DataTypes.STRING,
    allowNull: true
  },
  error_message: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  provider_message_id: {
    type: DataTypes.STRING,
    allowNull: true
  },
  response_payload: {
    type: DataTypes.TEXT,
    allowNull: true
  }
});

module.exports = WhatsAppLog;
