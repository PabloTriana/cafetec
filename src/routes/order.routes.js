import { Router } from 'express'
import { createOrder, getOrders, getOrder, updateOrder, deletedOrder } from '../controllers/order.controller.js'

const router = Router();

router.post('', createOrder);
router.get('', getOrders);
router.get('/:id', getOrder);
router.patch('/:id', updateOrder);
router.delete('/:id', deletedOrder);

export default router;
