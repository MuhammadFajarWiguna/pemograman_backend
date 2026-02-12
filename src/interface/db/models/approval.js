"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Approval extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Approval.belongsTo(models.User, {
        foreignKey: "userId",
        as: "approver"
      });

      Approval.belongsTo(models.Cuti, {
        foreignKey: "cutiId",
        as: "cuti"
      })

      Approval.belongsTo(models.User, {
        foreignKey: "updatedBy",
        as: "updater"
      })
    }
  }
  Approval.init(
    {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
      },

      tanggal: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: new Date(),
      },

      userId: {
        type: DataTypes.INTEGER,
        references: {
          model: "user",
          key: "id",
        },
      },

      cutiId: {
        type: DataTypes.INTEGER,
        references: {
          model: "cuti",
          key: "id",
        },
      },

      catatan: {
        type: DataTypes.TEXT,
      },

      updatedBy: {
        type: DataTypes.INTEGER,
      },
    },
    {
      sequelize,
      modelName: "Approval",
      tableName: "approval"
    },
  );
  return Approval;
};
