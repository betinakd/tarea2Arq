import { Router } from 'express';
import { listLocations, gatherResource } from '../controllers/resource';

const router = Router();

router.get('/locations', listLocations);
router.post('/players/:id/gather', gatherResource);

export default router;