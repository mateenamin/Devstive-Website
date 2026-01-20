
import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class ActivityLog extends Model {
    static associate(models) {
      ActivityLog.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    }
  }
  ActivityLog.init({
    userId: {
      type: DataTypes.INTEGER,
      allowNull: true, // Can be null for unauthenticated actions or system actions
    },
    action: {
      type: DataTypes.STRING, // e.g., "GET /api/v1/projects"
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING, // Human readable description
      allowNull: true,
    },
    ip: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    sequelize,
    modelName: 'ActivityLog',
    tableName: 'activity_logs',
  });
  return ActivityLog;
};
