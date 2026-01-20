import {Router} from 'express';
import authRouter from './auth.route.js';
import projectRouter from './project.route.js';
import queryRouter from './query.route.js';
import activityLogRouter from './activityLog.route.js';
import filePreview_router from './filePreviewer.route.js';
const router = Router();

router.use('/auth',authRouter)
router.use('/projects',projectRouter)
router.use('/query',queryRouter)
router.use('/activity-log', activityLogRouter);
router.use('/uploads', filePreview_router);
export default router;
