
import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class UserToken extends Model {
    static associate(models) {
      UserToken.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }
  UserToken.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    token: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  }, {
    sequelize,
    modelName: 'UserToken',
    tableName: 'user_tokens',
  });
  return UserToken;
};
