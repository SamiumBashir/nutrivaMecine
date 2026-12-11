import { Request, Response, NextFunction } from 'express'
import { asyncHandler, AppError } from '../middleware/errorHandler'

// Cart is stored client-side via Zustand; server-side endpoints persist/validate
export const getCart = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  res.status(200).json({ success: true, items: [] })
})

export const addToCart = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { productId, quantity } = req.body

  if (!productId || !quantity) {
    throw new AppError('Product ID and quantity are required', 400)
  }

  res.status(200).json({
    success: true,
    item: { productId, quantity },
    message: 'Item added to cart',
  })
})

export const updateCartItem = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { productId } = req.params
  const { quantity } = req.body

  if (!quantity || quantity < 0) {
    throw new AppError('Valid quantity is required', 400)
  }

  res.status(200).json({
    success: true,
    item: { productId, quantity },
    message: 'Cart updated',
  })
})

export const removeCartItem = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { productId } = req.params

  res.status(200).json({
    success: true,
    message: 'Item removed from cart',
  })
})