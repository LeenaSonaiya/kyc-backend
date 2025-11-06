// models/Kyc.js
const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../utills/database");

const Kyc = sequelize.define(
  "Kyc",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },

    // Personal Info
    userName: { type: DataTypes.STRING, allowNull: true },
    email: { type: DataTypes.STRING, allowNull: true },
    gender: { type: DataTypes.STRING, allowNull: true },

    // KYC Details
    storeName: { type: DataTypes.STRING, allowNull: true },
    panCardNumber: { type: DataTypes.STRING, allowNull: true },
    nameOnPanCard: { type: DataTypes.STRING, allowNull: true },
    dateOfBirth: { type: DataTypes.DATEONLY, allowNull: true },
    typeOfCompany: { type: DataTypes.STRING, allowNull: true },
    businessType: { type: DataTypes.STRING, allowNull: true },
    panDocument: { type: DataTypes.STRING, allowNull: true },

    // GST Details
    gstNumber: { type: DataTypes.STRING, allowNull: true },
    tradeName: { type: DataTypes.STRING, allowNull: true },
    gstType: { type: DataTypes.STRING, allowNull: true },
    gstDocument: { type: DataTypes.STRING, allowNull: true },
    gstAddress: { type: DataTypes.STRING, allowNull: true },
    gstPincode: { type: DataTypes.STRING, allowNull: true },
    gstCountry: { type: DataTypes.STRING, allowNull: true },
    gstState: { type: DataTypes.STRING, allowNull: true },
    gstCity: { type: DataTypes.STRING, allowNull: true },

    // Warehouse Details
    warehouseName: { type: DataTypes.STRING, allowNull: true },
    contactPersonName: { type: DataTypes.STRING, allowNull: true },
    contactPersonMobile: { type: DataTypes.STRING, allowNull: true },
    warehouseAddress: { type: DataTypes.STRING, allowNull: true },
    warehousePincode: { type: DataTypes.STRING, allowNull: true },
    warehouseCountry: { type: DataTypes.STRING, allowNull: true },
    warehouseState: { type: DataTypes.STRING, allowNull: true },
    warehouseCity: { type: DataTypes.STRING, allowNull: true },

        status: {
      type: DataTypes.ENUM("Pending", "Approved", "Rejected"),
      allowNull: false,
      defaultValue: "Pending",
    },

  },
  {
    timestamps: true,
  }
);

module.exports = Kyc;
