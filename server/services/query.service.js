
import db from '../models/index.js';

const { Query, sequelize } = db;

const createQuery = async (queryData) => {
  return await sequelize.transaction(async (t) => {
    return await Query.create(queryData, { transaction: t });
  });
};

const getAllQuery = async () => {
    return await Query.findAll();
};

const getQueryById = async (id) => {
    return await Query.findByPk(id);
};
const updateQueryStatus = async (id, status) => {
    return await sequelize.transaction(async (t) => {
        const query = await Query.findByPk(id, { transaction: t });
        
        if (!query) {
            return null;
        }
        
        query.status = status;
        await query.save({ transaction: t });
        
        return query;
    });
};

const deleteQuery = async (id) => {
    return await sequelize.transaction(async (t) => {
        return await Query.destroy({
            where: { id },
            transaction: t
        });
    });
};

export default {
    createQuery,
    getAllQuery,
    getQueryById,
    updateQueryStatus,
    deleteQuery
};
