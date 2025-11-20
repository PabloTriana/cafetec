import { Router } from 'express'
import { createClient, getClients, getClient, deletedClient, updateClient } from '../controllers/client.controller.js'

const router = Router();

router.post('', createClient);
router.get('', getClients);
router.get('/:id', getClient);
router.delete('/:id',deletedClient);
router.patch('/:id', updateClient);

export default router;
