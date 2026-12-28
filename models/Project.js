const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Project = sequelize.define('Project', {
  slug: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  category: {
    type: DataTypes.ENUM('Residential', 'Commercial', 'Industrial'),
    allowNull: false
  },
  taglineKey: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descKey: {
    type: DataTypes.STRING,
    allowNull: false
  },
  plotSizes: {
    type: DataTypes.STRING,
    allowNull: true
  },
  offering: {
    type: DataTypes.STRING,
    allowNull: true
  },
  roadWidth: {
    type: DataTypes.STRING,
    allowNull: true
  },
  zoning: {
    type: DataTypes.STRING,
    allowNull: true
  },
  status: {
    type: DataTypes.STRING,
    allowNull: true
  },
  reraApproved: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  mapUrl: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  whatsappText: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true
  },
  image: {
    type: DataTypes.STRING,
    allowNull: true
  },
  verificationStatus: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'unverified'
  },
  lastVerifiedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  lastPriceUpdatedAt: {
    type: DataTypes.DATE,
    allowNull: true
  },
  tpZone: {
    type: DataTypes.STRING,
    allowNull: true
  },
  priceMin: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  priceMax: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  naStatus: {
    type: DataTypes.STRING,
    allowNull: true
  },
  formFStatus: {
    type: DataTypes.STRING,
    allowNull: true
  },
  reraStatus: {
    type: DataTypes.STRING,
    allowNull: true
  },
  projectUrl: {
    type: DataTypes.STRING,
    allowNull: true
  },
  whatsappNumber: {
    type: DataTypes.STRING,
    allowNull: true
  },
  developer: {
    type: DataTypes.STRING,
    allowNull: true
  },
  surveyNumbers: {
    type: DataTypes.STRING,
    allowNull: true
  },
  totalPlannedPlots: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  plotSizeCategories: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  naPermissions: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  verificationEvidence: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  portal_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'Portals',
      key: 'id'
    }
  }
});

module.exports = Project;
