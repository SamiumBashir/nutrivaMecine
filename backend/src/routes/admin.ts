import express from 'express'
import {
  getDashboardStats,
  getAllOrders,
  getAllUsers,
} from '../controllers/adminController'
import { protect, authorize } from '../middleware/auth'

const router = express.Router()

router.use(protect, authorize('admin'))

router.get('/dashboard', getDashboardStats)
router.get('/orders', getAllOrders)
router.get('/users', getAllUsers)

export default router