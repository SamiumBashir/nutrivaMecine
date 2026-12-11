import express from 'express'
import {
  register,
  login,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
  verifyEmail,
  sendVerificationEmail,
  googleAuth,
  googleAuthCallback,
} from '../middleware/oauth'
import { protect } from '../middleware/auth'

const router = express.Router()

// Public routes
router.post('/register', register)
router.post('/login', login)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password', resetPassword)
router.get('/verify-email', verifyEmail)
router.post('/send-verification-email', sendVerificationEmail)
router.get('/google', googleAuth)
router.get('/google/callback', googleAuthCallback)

// Protected routes
router.post('/logout', protect, logout)
router.get('/me', protect, getMe)

export default router