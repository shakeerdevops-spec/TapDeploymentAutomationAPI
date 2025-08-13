import { Router } from 'express';
import { routes as V1Routes } from './V1';

const router = Router();
router.use('/v1', V1Routes);

export { router as routes };
