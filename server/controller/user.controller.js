
import userService from "../services/user.service.js";
import { ApiResponse } from "../utils/apiResponse.utils.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { sendPasswordResetEmail, sendVerificationEmail } from "../utils/email.utils.js";
import crypto from "crypto";

dotenv.config();

export const createUser = async (req, res) => {
    try {
        const { username, email, password, contact, address, role } = req.body;
        const userExists = await userService.findUserByEmail(email);
        if (userExists) {
            return res.status(400).json(new ApiResponse(400, null, "User already exists"));
        }

        const encryptedPassword = jwt.sign(password, process.env.JWT_SECRET);

        const user = await userService.createUser({ username, email, password: encryptedPassword, contact, address, role });
        res.locals.userId = user.id;

        // Send for verification email
        const verificationToken = crypto.randomBytes(32).toString('hex');
        await userService.saveVerificationToken(user.id, verificationToken);
        const verificationTokenUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/verify-email/${verificationToken}`;
        await sendVerificationEmail(email, verificationTokenUrl);

        res.status(201).json(new ApiResponse(201, user, "Verification email sent. Please verify your email."));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};
export const emailVerification = async (req, res) => {
    try {
        const { token } = req.params;
        const user = await userService.findUserByVerificationToken(token);
        if (!user) {
            return res.status(400).json(new ApiResponse(400, null, "Invalid or expired token"));
        }
        await userService.updateVerificationStatus(user.id);

        res.status(200).json(new ApiResponse(200, null, "Email Verified successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userService.findUserByEmail(email);
        if (!user) {
            return res.status(404).json(new ApiResponse(404, null, "User not found"));
        }
        if (user.verified === false) {
            return res.status(404).json(new ApiResponse(404, null, "User email still not verified"));
        }
        if (user.status !== 'active') {
            return res.status(404).json(new ApiResponse(404, null, "User account is not active"));
        }

        try {
            const decryptedPassword = jwt.verify(user.password, process.env.JWT_SECRET);
            if (decryptedPassword !== password) {
                return res.status(401).json(new ApiResponse(401, null, "Invalid credentials"));
            }
        } catch (err) {
            return res.status(401).json(new ApiResponse(401, null, "Invalid credentials or token error"));
        }

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '3d' });
        await userService.saveToken(user.id, token);
        res.locals.userId = user.id;

        res.status(200).json(new ApiResponse(200, { user, token }, "Login successful"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

export const logoutUser = async (req, res) => {
    try {
        const token = req.token;
        if (token) {
            await userService.deleteToken(token);
        }
        res.status(200).json(new ApiResponse(200, null, "Logged out successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await userService.findUserByEmail(email);
        if (!user) {
            return res.status(404).json(new ApiResponse(404, null, "User not found"));
        }
        const resetToken = crypto.randomBytes(32).toString('hex');
        await userService.saveResetToken(user.id, resetToken);
        const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;
        await sendPasswordResetEmail(email, resetUrl);
        res.status(200).json(new ApiResponse(200, null, "Password reset email sent"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

export const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        const user = await userService.findUserByResetToken(token);
        if (!user) {
            return res.status(400).json(new ApiResponse(400, null, "Invalid or expired token"));
        }

        const encryptedPassword = jwt.sign(password, process.env.JWT_SECRET);
        await userService.updatePassword(user.id, encryptedPassword);

        res.status(200).json(new ApiResponse(200, null, "Password reset successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

export default { createUser, loginUser, logoutUser, forgotPassword, resetPassword, emailVerification };
