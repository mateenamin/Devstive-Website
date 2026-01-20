
import db from '../models/index.js';

const { Project, sequelize } = db;

const createProject = async (projectData) => {
  return await sequelize.transaction(async (t) => {
    return await Project.create(projectData, { transaction: t });
  });
};

const getAllProjects = async () => {
    return await Project.findAll();
};

const getProjectById = async (id) => {
    return await Project.findByPk(id);
};

const updateProject = async (id, projectData) => {
    return await sequelize.transaction(async (t) => {
        const [updated] = await Project.update(projectData, {
            where: { id },
            transaction: t
        });
        if (updated) {
            return await Project.findByPk(id, { transaction: t });
        }
        return null;
    });
};

const deleteProject = async (id) => {
    return await sequelize.transaction(async (t) => {
        return await Project.destroy({
            where: { id },
            transaction: t
        });
    });
};

export default {
    createProject,
    getAllProjects,
    getProjectById,
    updateProject,
    deleteProject
};
