
import db from '../models/index.js';

const { User, UserToken } = db;

const createUser = async (userData) => {
  return await User.create(userData);
};

const findUserByEmail = async (email) => {
  return await User.findOne({ where: { email } });
};

const findUserById = async (id) => {
    return await User.findByPk(id);
};

// Token Management
const saveToken = async (userId, token) => {
    // 3 days expiry
    const expiresAt = new Date(new Date().getTime() + 3 * 24 * 60 * 60 * 1000);
    return await UserToken.create({ userId, token, expiresAt });
};

const verifyToken = async (token) => {
    const userToken = await UserToken.findOne({ where: { token } });
    if (!userToken) return null;
    
    if (new Date() > userToken.expiresAt) {
        await userToken.destroy(); // Cleanup expired
        return null;
    }
    return userToken;
};

const deleteToken = async (token) => {
    return await UserToken.destroy({ where: { token } });
};

const saveResetToken = async (userId, token) => {
    const user = await User.findByPk(userId);
    if (!user) throw new Error("User not found");
    
    // Set expiry to 1 hour
    const expiresAt = new Date(Date.now() + 3600000);
    
    user.resetPasswordToken = token;
    user.resetPasswordExpires = expiresAt;
    await user.save();
    return user;
};

const findUserByResetToken = async (token) => {
    const { Op } = db.Sequelize;
    return await User.findOne({
        where: {
            resetPasswordToken: token,
            resetPasswordExpires: {
                [Op.gt]: new Date() // check if expiry is greater than now
            }
        }
    });
};
// Update Password
const updatePassword = async (userId, newPassword) => {
    const user = await User.findByPk(userId);
    if (!user) throw new Error("User not found");
    
    user.password = newPassword;
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();
    return user;
};


// Email Verification
const saveVerificationToken = async (userId, token) => {
    const user = await User.findByPk(userId);
    if (!user) throw new Error("User not found");
    
    // Set expiry to 1 hour
    const expiresAt = new Date(Date.now() + 3600000);
    
    user.verificationToken = token;
    user.verificationExpires = expiresAt;
    await user.save();
    return user;
};

const findUserByVerificationToken = async (token) => {
    const { Op } = db.Sequelize;
    return await User.findOne({
        where: {
            verificationToken: token,
            verificationExpires: {
                [Op.gt]: new Date() // check if expiry is greater than now
            }
        }
    });
};

const updateVerificationStatus = async (userId) => {
    const user = await User.findByPk(userId);
    if (!user) throw new Error("User not found");
    user.verified = true;
    user.status='active';
    user.verificationToken = null;
    user.verificationExpires = null;
    await user.save();
    return user;
};



export default {
  createUser,
  findUserByEmail,
  findUserById,
  saveToken,
  verifyToken,
  deleteToken,
  saveResetToken,
  findUserByResetToken,
  updatePassword,


  //Email Verification
  saveVerificationToken,
  findUserByVerificationToken,
  updateVerificationStatus,
};
