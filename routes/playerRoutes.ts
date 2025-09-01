import { Router } from 'express';
import { createPlayer, getPlayer, updatePlayer, deletePlayer, getInventory, deleteInventoryItem } from '../controllers/player';

const router = Router();

router.post('/players', createPlayer);
router.get('/players/:id', getPlayer);
router.put('/players/:id', updatePlayer);
router.delete('/players/:id', deletePlayer);
router.get('/players/:id/inventory', getInventory);
router.delete('/players/:id/inventory/:itemId', deleteInventoryItem);
export default router;