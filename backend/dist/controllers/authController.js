"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPassword = exports.forgotPassword = exports.getMe = exports.logout = exports.login = exports.register = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const errorHandler_1 = require("../middleware/errorHandler");
const db_1 = require("../config/db");
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRE = process.env.JWT_EXPIRE || '30d';
const mockUsers = [];
const generateToken = (id) => {
    return jsonwebtoken_1.default.sign({ id }, JWT_SECRET, { expiresIn: JWT_EXPIRE });
};
const sendTokenResponse = (user, statusCode, res) => {
    const token = generateToken(user.id.toString());
    const userResponse = {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        phone: user.phone,
        role: user.role,
        emailVerified: user.emailVerified,
    };
    res.status(statusCode).json({
        success: true,
        token,
        user: userResponse,
    });
};
exports.register = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { email, password, firstName, lastName, phone } = req.body;
    if (!(0, db_1.isDBConnected)()) {
        const userExists = mockUsers.find(u => u.email === email);
        if (userExists)
            throw new errorHandler_1.AppError('User already exists with this email', 400);
        const user = {
            id: String(mockUsers.length + 1),
            email,
            password,
            firstName,
            lastName,
            phone,
            role: 'customer',
            emailVerified: false,
        };
        mockUsers.push(user);
        return sendTokenResponse(user, 201, res);
    }
    const userExists = await User_1.default.findOne({ email });
    if (userExists)
        throw new errorHandler_1.AppError('User already exists with this email', 400);
    const user = await User_1.default.create({
        email,
        password,
        firstName,
        lastName,
        phone,
    });
    sendTokenResponse(user, 201, res);
});
exports.login = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw new errorHandler_1.AppError('Please provide email and password', 400);
    }
    if (!(0, db_1.isDBConnected)()) {
        const user = mockUsers.find(u => u.email === email);
        if (!user)
            throw new errorHandler_1.AppError('Invalid credentials', 401);
        // In mock mode, accept any password
        return sendTokenResponse(user, 200, res);
    }
    const user = await User_1.default.findOne({ email }).select('+password');
    if (!user)
        throw new errorHandler_1.AppError('Invalid credentials', 401);
    const isMatch = await user.comparePassword(password);
    if (!isMatch)
        throw new errorHandler_1.AppError('Invalid credentials', 401);
    sendTokenResponse(user, 200, res);
});
exports.logout = (0, errorHandler_1.asyncHandler)(async (_req, res, _next) => {
    res.status(200).json({ success: true, message: 'Logged out successfully' });
});
exports.getMe = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    if (!(0, db_1.isDBConnected)()) {
        const user = mockUsers.find(u => u.id === req.user?.id);
        if (!user)
            throw new errorHandler_1.AppError('User not found', 404);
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
        });
    }
    const user = await User_1.default.findById(req.user?.id).select('-password');
    if (!user)
        throw new errorHandler_1.AppError('User not found', 404);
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
    });
});
exports.forgotPassword = (0, errorHandler_1.asyncHandler)(async (_req, _res, _next) => {
    throw new errorHandler_1.AppError('Password reset not implemented yet', 501);
});
exports.resetPassword = (0, errorHandler_1.asyncHandler)(async (_req, _res, _next) => {
    throw new errorHandler_1.AppError('Password reset not implemented yet', 501);
});
//# sourceMappingURL=authController.js.map