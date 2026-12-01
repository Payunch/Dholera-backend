const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ExperimentEvent = sequelize.define('ExperimentEvent', {
  experiment_name: {
    type: DataTypes.STRING(80),
    allowNull: false
  },
  variant: {
    type: DataTypes.STRING(16),
    allowNull: false
  },
  event_type: {
    type: DataTypes.STRING(32),
    allowNull: false
  },
  traffic_segment: {
    type: DataTypes.STRING(32),
    allowNull: false,
    defaultValue: 'direct'
  },
  goal_name: {
    type: DataTypes.STRING(80),
    allowNull: true
  },
  page_path: {
    type: DataTypes.STRING(160),
    allowNull: true
  },
  visitor_key: {
    type: DataTypes.STRING(80),
    allowNull: true
  }
}, {
  indexes: [
    { fields: ['experiment_name', 'variant', 'event_type'] },
    { fields: ['experiment_name', 'traffic_segment'] },
    { fields: ['experiment_name', 'event_type', 'visitor_key'] }
  ]
});

module.exports = ExperimentEvent;
