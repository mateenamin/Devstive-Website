import {Router} from 'express';
import queryController from '../controller/query.controller.js';
import { auth } from '../middleware/auth.middleware.js';
import activityLogger from '../middleware/activityLogger.middleware.js';

const queryRouter = Router();


queryRouter.post('/create-query', activityLogger("New customer inquiry submitted"), queryController.createQuery);

// Super Admin only routes
queryRouter.get('/get-all-querys', auth, queryController.getAllQuery);
queryRouter.get('/get-query/:queryId', auth, queryController.getQueryById);
queryRouter.patch('/update-query-status/:queryId', auth, activityLogger("Customer inquiry status updated"), queryController.updateQueryStatus);

queryRouter.delete('/delete-query/:queryId', auth, activityLogger("Customer inquiry deleted"), queryController.deleteQuery);

export default queryRouter;
