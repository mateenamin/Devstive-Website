import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class Query extends Model {
    static associate(models) {
      // future associations
    }
  }

  Query.init(
    {
      fullname: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },

      businessname: {
        type: DataTypes.STRING,
        allowNull: true,
      },

      email: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isEmail: true,
        },
      },

      contact: {
        type: DataTypes.STRING,
        allowNull: false,
      },

      message: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      status: {
        type: DataTypes.ENUM('reviewed', 'under_review'),
        allowNull: false,
        defaultValue: 'under_review',
      },
    },
    {
      sequelize,
      modelName: 'Query',
      tableName: 'queries',
      timestamps: true,
    }
  );

  return Query;
};
