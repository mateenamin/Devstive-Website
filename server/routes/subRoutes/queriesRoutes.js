import {Router} from 'express';
import queriesController from '../../controllars/queriesController.js';
import validateObjectId from '../../middlewares/validateId.js';
const queriesRoutes = Router();

// Example queries routes
queriesRoutes.get('/', queriesController.getAllQueries);

queriesRoutes.get('/:id',validateObjectId, queriesController.getbyid);

queriesRoutes.post('/create', queriesController.createQueries);

queriesRoutes.patch('/update/:id',validateObjectId, queriesController.updateQueries);

queriesRoutes.delete('/delete/:id',validateObjectId, queriesController.deleteQueries);

export default queriesRoutes;