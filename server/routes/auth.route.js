import { Router } from 'express';
import {
    createUser,
    loginUser,
    logoutUser,
    forgotPassword,
    resetPassword,
    emailVerification
} from '../controller/user.controller.js';
import { auth } from '../middleware/auth.middleware.js';
import activityLogger from '../middleware/activityLogger.middleware.js';

const authRouter = Router();


authRouter.post('/signup', activityLogger("New matching account created"), createUser);
authRouter.post('/login-user', activityLogger("User logged into the system"), loginUser);
authRouter.post('/logout', auth, activityLogger("User logged out"), logoutUser);
authRouter.post('/forgot-password', activityLogger("Password reset requested"), forgotPassword);
authRouter.post('/reset-password/:token', activityLogger("Password successfully reset"), resetPassword);
authRouter.post('/verify-email/:token', activityLogger("Email address verified"), emailVerification);

export default authRouter;
