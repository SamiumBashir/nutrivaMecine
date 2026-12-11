import { Request, Response, NextFunction } from 'express'
import { asyncHandler, AppError } from '../middleware/errorHandler'

export const subscribe = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { email } = req.body

  if (!email) {
    throw new AppError('Email is required', 400)
  }

  // In production, integrate with email service (Mailchimp, ConvertKit, etc.)
  console.log(`Newsletter signup: ${email}`)

  res.status(200).json({
    success: true,
    message: 'Successfully subscribed to newsletter',
  })
})