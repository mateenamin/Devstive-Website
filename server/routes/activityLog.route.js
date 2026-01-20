
import { Router } from "express";
import activityLogController from "../controller/activityLog.controller.js";
import { auth } from "../middleware/auth.middleware.js";

const activityLogRouter = Router();

activityLogRouter.get(
  "/get-all-logs",
  auth,
  activityLogController.getAllLogs
);

export default activityLogRouter;
