import express from 'express'
import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
} from '../controllers/orderController'
import { protect, authorize } from '../middleware/auth'

const router = express.Router()

router.post('/', createOrder)
router.get('/', getMyOrders)
router.get('/:id', getOrderById)
router.patch('/:id/status', protect, authorize('admin'), updateOrderStatus)

export default router