import { Router } from 'express';

const router = Router();


import projectRoutes from './subRoutes/projectRoutes.js';
import servicesRoutes from './subRoutes/servicesRoutes.js';
import queriesRoutes from './subRoutes/queriesRoutes.js';

// Project Route
router.use('/api/v1/project', projectRoutes);

// Services Route
router.use('/api/v1/services', servicesRoutes);

// Queries Route
router.use('/api/v1/queries', queriesRoutes);

export default router;
