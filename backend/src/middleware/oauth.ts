import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import User, { IUser } from '../models/User'
import { AppError, asyncHandler } from './errorHandler'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'
const JWT_EXPIRE = process.env.JWT_EXPIRE || '30d'
const FRONTEND_URL = process.env.CLIENT_URL || 'http://localhost:3000'

// OAuth Provider Configuration
const OAUTH_PROVIDERS = {
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    redirectUri: `${FRONTEND_URL}/api/auth/google/callback`,
    scope: ['profile', 'email'],
  },
  facebook: {
    clientId: process.env.FACEBOOK_CLIENT_ID,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    redirectUri: `${FRONTEND_URL}/api/auth/facebook/callback`,
    scope: ['public_profile', 'email'],
  },
  apple: {
    clientId: process.env.APPLE_CLIENT_ID,
    clientSecret: process.env.APPLE_CLIENT_SECRET,
    redirectUri: `${FRONTEND_URL}/api/auth/apple/callback`,
    scope: ['name', 'email'],
  },
}

export const generateToken = (id: string, role: string = 'customer'): string => {
  return jwt.sign(
    {
      id,
      role,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + Math.floor((JWT_EXPIRE as any) * 24 * 60 * 60),
    },
    JWT_SECRET
  )
}

export const sendTokenResponse = (user: any, statusCode: number, res: Response) => {
  const token = generateToken(user._id.toString(), user.role)

  const userResponse = {
    id: user._id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    role: user.role,
    emailVerified: user.emailVerified,
    profileImage: user.profileImage || null,
  }

  res.status(statusCode).json({
    success: true,
    token,
    user: userResponse,
  })
}

export const register = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { email, password, firstName, lastName, phone } = req.body

  // Email validation
  if (!email || !email.includes('@')) {
    throw new AppError('Please provide a valid email address', 400)
  }

  // Password strength validation
  if (!password || password.length < 8) {
    throw new AppError('Password must be at least 8 characters long', 400)
  }

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  if (!passwordRegex.test(password)) {
    throw new AppError('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character', 400)
  }

  // Check if user exists
  const userExists = await User.findOne({ email })
  if (userExists) {
    throw new AppError('User already exists with this email', 400)
  }

  // Create user
  const user = await User.create({
    email,
    password,
    firstName,
    lastName,
    phone,
    role: 'customer',
    emailVerified: false,
  })

  // Send verification email (mock implementation)
  console.log(`Verification email sent to: ${email}`)

  sendTokenResponse(user, 201, res)
})

export const login = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { email, password } = req.body

  if (!email || !password) {
    throw new AppError('Please provide email and password', 400)
  }

  // Find user with password
  const user = await User.findOne({ email }).select('+password')
  if (!user) {
    // Simulate same response time for security
    await new Promise(resolve => setTimeout(resolve, 500))
    throw new AppError('Invalid credentials', 401)
  }

  // Check password
  const isMatch = await user.comparePassword(password)
  if (!isMatch) {
    throw new AppError('Invalid credentials', 401)
  }

  // Generate session token
  const token = generateToken(user._id.toString(), user.role)

  // Update last login
  user.lastLogin = new Date()
  await user.save()

  // Send token response
  sendTokenResponse(user, 200, res)
})

export const googleAuth = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  // Implement Google OAuth flow
  const { OAuth2 } = require('google-auth-library')
  const oauth2Client = new OAuth2(
    OAUTH_PROVIDERS.google.clientId,
    OAUTH_PROVIDERS.google.clientSecret,
    OAUTH_PROVIDERS.google.redirectUri
  )

  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    scope: OAUTH_PROVIDERS.google.scope.join(' '),
    include_granted_scopes: 'true',
    prompt: 'consent',
  })

  res.redirect(authUrl)
})

export const googleAuthCallback = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  // Implement Google OAuth callback handling
  const { code } = req.query

  if (!code) {
    throw new AppError('Authorization code not provided', 400)
  }

  try {
    const { OAuth2 } = require('google-auth-library')
    const oauth2Client = new OAuth2(
      OAUTH_PROVIDERS.google.clientId,
      OAUTH_PROVIDERS.google.clientSecret,
      OAUTH_PROVIDERS.google.redirectUri
    )

    const { tokens } = await oauth2Client.getToken(code)
    const accessToken = tokens.access_token

    // Fetch user profile from Google
    const { GoogleAuth } = require('googleapis')
    const oauth2ClientAuthenticated = new GoogleAuth({ auth: OAUTH_PROVIDERS.google })
    const userInfo = await oauth2ClientAuthenticated.oauth2.userinfo.get()

    // Find or create user
    let user = await User.findOne({ email: userInfo.data.email })
    if (!user) {
      user = await User.create({
        email: userInfo.data.email,
        firstName: userInfo.data.givenName,
        lastName: userInfo.data.familyName,
        profileImage: userInfo.data.picture,
        password: 'OAUTH_' + Math.random().toString(36).slice(2),
        role: 'customer',
        emailVerified: userInfo.data.verified_email,
      })
    }

    sendTokenResponse(user, 200, res)
  } catch (error) {
    throw new AppError('Google authentication failed', 500)
  }
})

export const forgotPassword = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { email } = req.body

  if (!email) {
    throw new AppError('Please provide email address', 400)
  }

  const user = await User.findOne({ email })
  if (!user) {
    // Don't reveal that user doesn't exist for security
    return res.status(200).json({
      success: true,
      message: 'If the email exists, a password reset link has been sent',
    })
  }

  // Generate password reset token (in production, use Redis with expiration)
  const resetToken = require('crypto').randomBytes(32).toString('hex')
  const resetTokenExpiry = new Date(Date.now() + 3600000) // 1 hour

  user.resetPasswordToken = resetToken
  user.resetPasswordExpiry = resetTokenExpiry
  await user.save()

  // Send password reset email (mock implementation)
  console.log(`Password reset email sent to: ${email}`)
  console.log(`Reset token: ${resetToken} (expires in 1 hour)`)

  res.status(200).json({
    success: true,
    message: 'Password reset email has been sent',
  })
})

export const resetPassword = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { token, password } = req.body

  if (!token || !password) {
    throw new AppError('Please provide token and new password', 400)
  }

  if (password.length < 8) {
    throw new AppError('Password must be at least 8 characters long', 400)
  }

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
  if (!passwordRegex.test(password)) {
    throw new AppError('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character', 400)
  }

  const user = await User.findOne({
    resetPasswordToken: token,
    resetPasswordExpiry: { $gt: new Date() },
  })

  if (!user) {
    throw new AppError('Invalid or expired reset token', 400)
  }

  user.password = password
  user.resetPasswordToken = undefined
  user.resetPasswordExpiry = undefined
  await user.save()

  res.status(200).json({
    success: true,
    message: 'Password has been reset successfully',
  })
})

export const verifyEmail = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { token } = req.query

  if (!token) {
    throw new AppError('Verification token not provided', 400)
  }

  const user = await User.findOne({ verificationToken: token, verificationTokenExpiry: { $gt: new Date() } })

  if (!user) {
    throw new AppError('Invalid or expired verification token', 400)
  }

  user.emailVerified = true
  user.verificationToken = undefined
  user.verificationTokenExpiry = undefined
  await user.save()

  res.status(200).json({
    success: true,
    message: 'Email has been verified successfully',
  })
})

export const sendVerificationEmail = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  const { email } = req.body

  if (!email) {
    throw new AppError('Please provide email address', 400)
  }

  const user = await User.findOne({ email })
  if (!user) {
    throw new AppError('User not found', 404)
  }

  if (user.emailVerified) {
    return res.status(400).json({
      success: false,
      message: 'Email already verified',
    })
  }

  // Generate verification token
  const verificationToken = require('crypto').randomBytes(32).toString('hex')
  const verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

  user.verificationToken = verificationToken
  user.verificationTokenExpiry = verificationTokenExpiry
  await user.save()

  // Send verification email (mock implementation)
  console.log(`Verification email sent to: ${email}`)
  console.log(`Verification token: ${verificationToken} (expires in 24 hours)`)

  res.status(200).json({
    success: true,
    message: 'Verification email has been sent',
  })
})

export const logout = asyncHandler(async (req: Request, res: Response, _next: NextFunction) => {
  // Clear session on server side if needed (for JWT tokens)
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  })
})

export const getMe = asyncHandler(async (req: Request & { user?: { id: string } }, res: Response, _next: NextFunction) => {
  const user = await User.findById(req.user?.id).select('-password -resetPasswordToken -verificationToken')
  if (!user) {
    throw new AppError('User not found', 404)
  }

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
      profileImage: user.profileImage || null,
      lastLogin: user.lastLogin,
      createdAt: user.createdAt,
    },
  })
})