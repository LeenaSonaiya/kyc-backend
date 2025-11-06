const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../utills/database")

const User = sequelize.define(
  "User",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },

    userName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
    },
    role: {
      type: DataTypes.ENUM("admin","seller"),
      defaultValue: "seller"
    },
  },
  {
    timestamps: true,
  }
);

module.exports = User;
