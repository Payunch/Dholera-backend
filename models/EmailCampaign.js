const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EmailCampaign = sequelize.define('EmailCampaign', {
  subject: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  preview_text: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  body_html: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  segment: {
    type: DataTypes.STRING(40),
    allowNull: false,
    defaultValue: 'all'
  },
  utm_campaign: {
    type: DataTypes.STRING(120),
    allowNull: false,
    defaultValue: 'dholera_newsletter'
  },
  status: {
    type: DataTypes.STRING(32),
    allowNull: false,
    defaultValue: 'draft'
  },
  total_recipients: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  sent_count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  failed_count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  bounce_count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  open_count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  click_count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  unsubscribe_count: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  sent_at: {
    type: DataTypes.DATE,
    allowNull: true
  }
});

module.exports = EmailCampaign;
