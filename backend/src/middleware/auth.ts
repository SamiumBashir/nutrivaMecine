import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User'
import { AppError, asyncHandler } from './errorHandler'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export interface AuthRequest extends Request {
  user?: {
    id: string
    email: string
    role: string
  }
}

export const protect = asyncHandler(async (req: AuthRequest, _res: Response, next: NextFunction) => {
  let token: string | undefined

  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1]
  }

  if (!token) {
    return next(new AppError('Not authorized, no token', 401))
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; email: string; role: string }
    const user = await User.findById(decoded.id).select('-password')

    if (!user) {
      return next(new AppError('User no longer exists', 401))
    }

    req.user = { id: decoded.id, email: decoded.email, role: decoded.role }
    next()
  } catch (error) {
    return next(new AppError('Not authorized, token failed', 401))
  }
})

export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError('Not authorized to access this route', 403))
    }
    next()
  }
}

export const optionalAuth = asyncHandler(async (req: AuthRequest, _res: Response, next: NextFunction) => {
  let token: string | undefined

  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1]
  }

  if (token) {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { id: string; email: string; role: string }
      const user = await User.findById(decoded.id).select('-password')
      if (user) {
        req.user = { id: decoded.id, email: decoded.email, role: decoded.role }
      }
    } catch {
      // Ignore token errors for optional auth
    }
  }

  next()
})