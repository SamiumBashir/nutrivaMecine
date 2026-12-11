import { Request, Response, NextFunction } from 'express'
import Order from '../models/Order'
import Product from '../models/Product'
import User from '../models/User'
import Category from '../models/Category'
import { AppError, asyncHandler } from '../middleware/errorHandler'

export const getDashboardStats = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  const [totalOrders, totalRevenue, totalUsers, totalProducts] = await Promise.all([
    Order.countDocuments(),
    Order.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]),
    User.countDocuments(),
    Product.countDocuments(),
  ])

  const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5)

  res.status(200).json({
    success: true,
    stats: {
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      totalUsers,
      totalProducts,
    },
    recentOrders,
  })
})

export const getAllOrders = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  const orders = await Order.find().sort({ createdAt: -1 })
  res.status(200).json({ success: true, orders })
})

export const getAllUsers = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 })
  res.status(200).json({ success: true, users })
})

export const createCategory = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const category = await Category.create(req.body)
  res.status(201).json({ success: true, category })
})