import express from 'express'
import {
  getAllProducts,
  getProductBySlug,
  getFeaturedProducts,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController'
import { protect, authorize } from '../middleware/auth'

const router = express.Router()

router.get('/', getAllProducts)
router.get('/categories', getCategories)
router.get('/featured', getFeaturedProducts)
router.get('/:slug', getProductBySlug)

router.post('/', protect, authorize('admin'), createProduct)
router.patch('/:id', protect, authorize('admin'), updateProduct)
router.delete('/:id', protect, authorize('admin'), deleteProduct)

export default router