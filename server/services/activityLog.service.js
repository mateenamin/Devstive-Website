
import db from '../models/index.js';

const { ActivityLog, User } = db;

const createLog = async (data) => {
  return await ActivityLog.create(data);
};

const getAllLogs = async () => {
  return await ActivityLog.findAll({
    include: [{
      model: User,
      as: 'user',
      attributes: ['username', 'email']
    }],
    order: [['timestamp', 'DESC']]
  });
};

export default {
  createLog,
  getAllLogs
};
