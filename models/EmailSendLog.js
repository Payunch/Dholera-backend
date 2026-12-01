const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EmailSendLog = sequelize.define('EmailSendLog', {
  campaign_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  recipient_name: {
    type: DataTypes.STRING(120),
    allowNull: true
  },
  source_table: {
    type: DataTypes.STRING(32),
    allowNull: false
  },
  tracking_id: {
    type: DataTypes.STRING(64),
    allowNull: false,
    unique: true
  },
  provider_id: {
    type: DataTypes.STRING(120),
    allowNull: true
  },
  status: {
    type: DataTypes.STRING(32),
    allowNull: false,
    defaultValue: 'pending'
  },
  error_message: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  opened_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  clicked_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  unsubscribed_at: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  indexes: [
    { fields: ['campaign_id', 'status'] },
    { fields: ['tracking_id'] },
    { fields: ['email'] }
  ]
});

module.exports = EmailSendLog;
