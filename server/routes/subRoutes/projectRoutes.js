import {Router} from 'express';
import projectController from '../../controllars/projectController.js';
import validateObjectId from '../../middlewares/validateId.js';
const projectRoutes = Router();

// Example project routes
projectRoutes.get('/', projectController.getAllProjects);

projectRoutes.get('/:id',validateObjectId, projectController.getbyid);

projectRoutes.post('/create', projectController.createProject);

projectRoutes.patch('/update/:id',validateObjectId, projectController.updateProject);

projectRoutes.delete('/delete/:id',validateObjectId, projectController.deleteProject);

export default projectRoutes;