import {Router} from 'express';
import servicesController from '../../controllars/servicesController.js';
import validateObjectId from '../../middlewares/validateId.js';
const servicesRoutes = Router();

// Example services routes
servicesRoutes.get('/', servicesController.getAllServices);

servicesRoutes.get('/:id',validateObjectId, servicesController.getbyid);

servicesRoutes.post('/create', servicesController.createServices);

servicesRoutes.patch('/update/:id',validateObjectId, servicesController.updateServices);

servicesRoutes.delete('/delete/:id',validateObjectId, servicesController.deleteServices);

export default servicesRoutes;