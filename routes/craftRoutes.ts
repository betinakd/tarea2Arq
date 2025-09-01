import { Router } from 'express';
import { listRecipes, craftItem, getLearnableRecipes } from '../controllers/craft';

const router = Router();

router.get('/recipes', listRecipes);
router.post('/players/:id/craft', craftItem);
router.get('/players/:id/recipes', getLearnableRecipes);

export default router;
