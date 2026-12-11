import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User'
import { AppError, asyncHandler } from '../middleware/errorHandler'
import { isDBConnected } from '../config/db'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'
const JWT_EXPIRE = process.env.JWT_EXPIRE || '30d'

const mockUsers: any[] = []

const generateToken = (id: string): string => {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: JWT_EXPIRE })
}

const sendTokenResponse = (user: any, statusCode: number, res: Response) => {
  const token = generateToken(user.id.toString())
  const userResponse = {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    role: user.role,
    emailVerified: user.emailVerified,
  }

  res.status(statusCode).json({
    success: true,
    token,
    user: userResponse,
  })
}

export const register = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { email, password, firstName, lastName, phone } = req.body

  if (!isDBConnected()) {
    const userExists = mockUsers.find(u => u.email === email)
    if (userExists) throw new AppError('User already exists with this email', 400)

    const user = {
      id: String(mockUsers.length + 1),
      email,
      password,
      firstName,
      lastName,
      phone,
      role: 'customer',
      emailVerified: false,
    }
    mockUsers.push(user)
    return sendTokenResponse(user, 201, res)
  }

  const userExists = await User.findOne({ email })
  if (userExists) throw new AppError('User already exists with this email', 400)

  const user = await User.create({
    email,
    password,
    firstName,
    lastName,
    phone,
  })

  sendTokenResponse(user, 201, res)
})

export const login = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { email, password } = req.body

  if (!email || !password) {
    throw new AppError('Please provide email and password', 400)
  }

  if (!isDBConnected()) {
    const user = mockUsers.find(u => u.email === email)
    if (!user) throw new AppError('Invalid credentials', 401)
    // In mock mode, accept any password
    return sendTokenResponse(user, 200, res)
  }

  const user = await User.findOne({ email }).select('+password')
  if (!user) throw new AppError('Invalid credentials', 401)

  const isMatch = await user.comparePassword(password)
  if (!isMatch) throw new AppError('Invalid credentials', 401)

  sendTokenResponse(user, 200, res)
})

export const logout = asyncHandler(async (_req: Request, res: Response, _next: NextFunction) => {
  res.status(200).json({ success: true, message: 'Logged out successfully' })
})

export const getMe = asyncHandler(async (req: Request & { user?: { id: string } }, res: Response, _next: NextFunction) => {
  if (!isDBConnected()) {
    const user = mockUsers.find(u => u.id === req.user?.id)
    if (!user) throw new AppError('User not found', 404)
    return res.status(200).json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        role: user.role,
        emailVerified: user.emailVerified,
      },
    })
  }

  const user = await User.findById(req.user?.id).select('-password')
  if (!user) throw new AppError('User not found', 404)

  res.status(200).json({
    success: true,
    user: {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      role: user.role,
      emailVerified: user.emailVerified,
    },
  })
})

export const forgotPassword = asyncHandler(async (_req: Request, _res: Response, _next: NextFunction) => {
  throw new AppError('Password reset not implemented yet', 501)
})

export const resetPassword = asyncHandler(async (_req: Request, _res: Response, _next: NextFunction) => {
  throw new AppError('Password reset not implemented yet', 501)
})