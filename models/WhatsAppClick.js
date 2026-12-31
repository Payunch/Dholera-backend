const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const WhatsAppClick = sequelize.define('WhatsAppClick', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  click_date: {
    type: DataTypes.STRING(10),
    allowNull: false,
  },
  source: {
    type: DataTypes.STRING(100),
    allowNull: true,
    defaultValue: 'website',
  },
  page_path: {
    type: DataTypes.STRING(180),
    allowNull: true,
    defaultValue: '/',
  },
  label: {
    type: DataTypes.STRING(140),
    allowNull: true,
  },
  href: {
    type: DataTypes.STRING(300),
    allowNull: true,
  },
}, {
  tableName: 'whatsapp_clicks',
  timestamps: true,
  indexes: [
    { fields: ['click_date'] },
    { fields: ['createdAt'] },
  ],
});

module.exports = WhatsAppClick;
