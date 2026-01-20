import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class User extends Model {
    static associate(models) {
      // User → FranchiseRequests (one-to-many)
     

      // User → ActivityLogs (if exists)
      User.hasMany(models.ActivityLog, {
        foreignKey: 'userId',
        as: 'activityLogs',
      });

     
    }
  }

  User.init(
    {
      username: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
      email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
      password: { type: DataTypes.STRING, allowNull: false, validate: { len: [8, 500] } },
      contact: { type: DataTypes.STRING, allowNull: false },
      address: { type: DataTypes.STRING, allowNull: true },
      verified: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
      status: { type: DataTypes.ENUM('active', 'pending', 'suspended'), allowNull: false, defaultValue: 'pending' },
      role: { type: DataTypes.ENUM('superadmin', 'seller', 'investor'), allowNull: false },
      notes: { type: DataTypes.STRING, allowNull: true },
      resetPasswordToken: { type: DataTypes.STRING, allowNull: true },
      resetPasswordExpires: { type: DataTypes.DATE, allowNull: true },
      verificationToken: { type: DataTypes.STRING, allowNull: true },
      verificationExpires: { type: DataTypes.DATE, allowNull: true },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'users',
      timestamps: true,
    }
  );

  return User;
};
