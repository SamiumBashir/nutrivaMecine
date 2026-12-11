"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.logout = exports.sendVerificationEmail = exports.verifyEmail = exports.resetPassword = exports.forgotPassword = exports.googleAuthCallback = exports.googleAuth = exports.login = exports.register = exports.sendTokenResponse = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const errorHandler_1 = require("./errorHandler");
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '30d';
const FRONTEND_URL = process.env.CLIENT_URL || 'http://localhost:3000';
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
};
const generateToken = (id, role = 'customer') => {
    return jsonwebtoken_1.default.sign({
        id,
        role,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + Math.floor(JWT_EXPIRE * 24 * 60 * 60),
    }, JWT_SECRET);
};
exports.generateToken = generateToken;
const sendTokenResponse = (user, statusCode, res) => {
    const token = (0, exports.generateToken)(user._id.toString(), user.role);
    const userResponse = {
        id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        role: user.role,
        emailVerified: user.emailVerified,
        profileImage: user.profileImage || null,
    };
    res.status(statusCode).json({
        success: true,
        token,
        user: userResponse,
    });
};
exports.sendTokenResponse = sendTokenResponse;
exports.register = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { email, password, firstName, lastName, phone } = req.body;
    // Email validation
    if (!email || !email.includes('@')) {
        throw new errorHandler_1.AppError('Please provide a valid email address', 400);
    }
    // Password strength validation
    if (!password || password.length < 8) {
        throw new errorHandler_1.AppError('Password must be at least 8 characters long', 400);
    }
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
        throw new errorHandler_1.AppError('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character', 400);
    }
    // Check if user exists
    const userExists = await User_1.default.findOne({ email });
    if (userExists) {
        throw new errorHandler_1.AppError('User already exists with this email', 400);
    }
    // Create user
    const user = await User_1.default.create({
        email,
        password,
        firstName,
        lastName,
        phone,
        role: 'customer',
        emailVerified: false,
    });
    // Send verification email (mock implementation)
    console.log(`Verification email sent to: ${email}`);
    (0, exports.sendTokenResponse)(user, 201, res);
});
exports.login = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw new errorHandler_1.AppError('Please provide email and password', 400);
    }
    // Find user with password
    const user = await User_1.default.findOne({ email }).select('+password');
    if (!user) {
        // Simulate same response time for security
        await new Promise(resolve => setTimeout(resolve, 500));
        throw new errorHandler_1.AppError('Invalid credentials', 401);
    }
    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        throw new errorHandler_1.AppError('Invalid credentials', 401);
    }
    // Generate session token
    const token = (0, exports.generateToken)(user._id.toString(), user.role);
    // Update last login
    user.lastLogin = new Date();
    await user.save();
    // Send token response
    (0, exports.sendTokenResponse)(user, 200, res);
});
exports.googleAuth = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    // Implement Google OAuth flow
    const { OAuth2 } = require('google-auth-library');
    const oauth2Client = new OAuth2(OAUTH_PROVIDERS.google.clientId, OAUTH_PROVIDERS.google.clientSecret, OAUTH_PROVIDERS.google.redirectUri);
    const authUrl = oauth2Client.generateAuthUrl({
        access_type: 'offline',
        scope: OAUTH_PROVIDERS.google.scope.join(' '),
        include_granted_scopes: 'true',
        prompt: 'consent',
    });
    res.redirect(authUrl);
});
exports.googleAuthCallback = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    // Implement Google OAuth callback handling
    const { code } = req.query;
    if (!code) {
        throw new errorHandler_1.AppError('Authorization code not provided', 400);
    }
    try {
        const { OAuth2 } = require('google-auth-library');
        const oauth2Client = new OAuth2(OAUTH_PROVIDERS.google.clientId, OAUTH_PROVIDERS.google.clientSecret, OAUTH_PROVIDERS.google.redirectUri);
        const { tokens } = await oauth2Client.getToken(code);
        const accessToken = tokens.access_token;
        // Fetch user profile from Google
        const { GoogleAuth } = require('googleapis');
        const oauth2ClientAuthenticated = new GoogleAuth({ auth: OAUTH_PROVIDERS.google });
        const userInfo = await oauth2ClientAuthenticated.oauth2.userinfo.get();
        // Find or create user
        let user = await User_1.default.findOne({ email: userInfo.data.email });
        if (!user) {
            user = await User_1.default.create({
                email: userInfo.data.email,
                firstName: userInfo.data.givenName,
                lastName: userInfo.data.familyName,
                profileImage: userInfo.data.picture,
                password: 'OAUTH_' + Math.random().toString(36).slice(2),
                role: 'customer',
                emailVerified: userInfo.data.verified_email,
            });
        }
        (0, exports.sendTokenResponse)(user, 200, res);
    }
    catch (error) {
        throw new errorHandler_1.AppError('Google authentication failed', 500);
    }
});
exports.forgotPassword = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { email } = req.body;
    if (!email) {
        throw new errorHandler_1.AppError('Please provide email address', 400);
    }
    const user = await User_1.default.findOne({ email });
    if (!user) {
        // Don't reveal that user doesn't exist for security
        return res.status(200).json({
            success: true,
            message: 'If the email exists, a password reset link has been sent',
        });
    }
    // Generate password reset token (in production, use Redis with expiration)
    const resetToken = require('crypto').randomBytes(32).toString('hex');
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpiry = resetTokenExpiry;
    await user.save();
    // Send password reset email (mock implementation)
    console.log(`Password reset email sent to: ${email}`);
    console.log(`Reset token: ${resetToken} (expires in 1 hour)`);
    res.status(200).json({
        success: true,
        message: 'Password reset email has been sent',
    });
});
exports.resetPassword = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { token, password } = req.body;
    if (!token || !password) {
        throw new errorHandler_1.AppError('Please provide token and new password', 400);
    }
    if (password.length < 8) {
        throw new errorHandler_1.AppError('Password must be at least 8 characters long', 400);
    }
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
        throw new errorHandler_1.AppError('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character', 400);
    }
    const user = await User_1.default.findOne({
        resetPasswordToken: token,
        resetPasswordExpiry: { $gt: new Date() },
    });
    if (!user) {
        throw new errorHandler_1.AppError('Invalid or expired reset token', 400);
    }
    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiry = undefined;
    await user.save();
    res.status(200).json({
        success: true,
        message: 'Password has been reset successfully',
    });
});
exports.verifyEmail = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { token } = req.query;
    if (!token) {
        throw new errorHandler_1.AppError('Verification token not provided', 400);
    }
    const user = await User_1.default.findOne({ verificationToken: token, verificationTokenExpiry: { $gt: new Date() } });
    if (!user) {
        throw new errorHandler_1.AppError('Invalid or expired verification token', 400);
    }
    user.emailVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpiry = undefined;
    await user.save();
    res.status(200).json({
        success: true,
        message: 'Email has been verified successfully',
    });
});
exports.sendVerificationEmail = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { email } = req.body;
    if (!email) {
        throw new errorHandler_1.AppError('Please provide email address', 400);
    }
    const user = await User_1.default.findOne({ email });
    if (!user) {
        throw new errorHandler_1.AppError('User not found', 404);
    }
    if (user.emailVerified) {
        return res.status(400).json({
            success: false,
            message: 'Email already verified',
        });
    }
    // Generate verification token
    const verificationToken = require('crypto').randomBytes(32).toString('hex');
    const verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
    user.verificationToken = verificationToken;
    user.verificationTokenExpiry = verificationTokenExpiry;
    await user.save();
    // Send verification email (mock implementation)
    console.log(`Verification email sent to: ${email}`);
    console.log(`Verification token: ${verificationToken} (expires in 24 hours)`);
    res.status(200).json({
        success: true,
        message: 'Verification email has been sent',
    });
});
exports.logout = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    // Clear session on server side if needed (for JWT tokens)
    res.status(200).json({
        success: true,
        message: 'Logged out successfully',
    });
});
exports.getMe = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const user = await User_1.default.findById(req.user?.id).select('-password -resetPasswordToken -verificationToken');
    if (!user) {
        throw new errorHandler_1.AppError('User not found', 404);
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
    });
});
//# sourceMappingURL=oauth.js.map