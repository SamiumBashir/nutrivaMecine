import { Request, Response, NextFunction } from 'express'
import Order from '../models/Order'
import Product from '../models/Product'
import { AppError, asyncHandler } from '../middleware/errorHandler'

export const createOrder = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const {
    email,
    phone,
    firstName,
    lastName,
    shippingAddress,
    billingAddress,
    paymentMethod,
    items,
  } = req.body

  if (!items || items.length === 0) {
    throw new AppError('No items in order', 400)
  }

  let subtotal = 0
  const orderItems = []

  for (const item of items) {
    const product = await Product.findById(item.product)
    if (!product) {
      throw new AppError(`Product ${item.product} not found`, 404)
    }
    if (product.stockQuantity < item.quantity) {
      throw new AppError(`Insufficient stock for ${product.name}`, 400)
    }

    orderItems.push({
      product: product._id,
      name: product.name,
      image: product.images[0] || '',
      price: product.price,
      quantity: item.quantity,
    })

    subtotal += product.price * item.quantity
  }

  const shipping = subtotal > 100 ? 0 : 9.99
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const order = await Order.create({
    user: req.body.userId,
    email,
    phone,
    firstName,
    lastName,
    shippingAddress,
    billingAddress: billingAddress || shippingAddress,
    paymentMethod,
    items: orderItems,
    subtotal,
    discount: 0,
    shipping,
    tax,
    total,
  })

  res.status(201).json({ success: true, order })
})

export const getMyOrders = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const userId = req.query.userId as string | undefined
  const query: any = {}
  if (userId) query.user = userId
  if (req.query.email) query.email = req.query.email

  const orders = await Order.find(query).sort({ createdAt: -1 })
  res.status(200).json({ success: true, orders })
})

export const getOrderById = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const order = await Order.findById(req.params.id).populate('items.product')
  if (!order) {
    throw new AppError('Order not found', 404)
  }

  res.status(200).json({ success: true, order })
})

export const updateOrderStatus = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { status } = req.body
  const order = await Order.findById(req.params.id)
  if (!order) throw new AppError('Order not found', 404)

  order.status = status
  await order.save()

  res.status(200).json({ success: true, order })
})