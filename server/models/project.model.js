
import { Model, DataTypes } from 'sequelize';

export default (sequelize) => {
  class Project extends Model {
    static associate(models) {
      // define association here
    }
  }
  Project.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    imageurl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    projecturl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    techstack: {
      type: DataTypes.JSONB, // Using JSONB for array of strings in Postgres
      allowNull: false,
      defaultValue: [],
    },
    client: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    role: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    duration: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  }, {
    sequelize,
    modelName: 'Project',
    tableName: 'projects',
  });
  return Project;
};
