import {Router} from 'express';
import projectController from '../controller/project.controller.js';
import createUploader from "../middleware/fileUploader.middleware.js";
import { auth } from '../middleware/auth.middleware.js';
const projectRouter = Router();



const projectUpload = createUploader({ folder: "uploads/projects" });


projectRouter.get('/get-all-projects',auth,projectController.getAllProjects);
projectRouter.get('/get-project/:projectId',auth,projectController.getProjectById);
projectRouter.post('/create-project',auth,projectUpload.single("imagefile"),projectController.createProject);
projectRouter.put('/update-project/:projectId',auth,projectUpload.single("imagefile"),projectController.updateProject);
projectRouter.delete('/delete-project/:projectId',auth,projectController.deleteProject);

export default projectRouter;
