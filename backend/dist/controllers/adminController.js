"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategory = exports.getAllUsers = exports.getAllOrders = exports.getDashboardStats = void 0;
const Order_1 = __importDefault(require("../models/Order"));
const Product_1 = __importDefault(require("../models/Product"));
const User_1 = __importDefault(require("../models/User"));
const Category_1 = __importDefault(require("../models/Category"));
const errorHandler_1 = require("../middleware/errorHandler");
exports.getDashboardStats = (0, errorHandler_1.asyncHandler)(async (_req, res, _next) => {
    const [totalOrders, totalRevenue, totalUsers, totalProducts] = await Promise.all([
        Order_1.default.countDocuments(),
        Order_1.default.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]),
        User_1.default.countDocuments(),
        Product_1.default.countDocuments(),
    ]);
    const recentOrders = await Order_1.default.find().sort({ createdAt: -1 }).limit(5);
    res.status(200).json({
        success: true,
        stats: {
            totalOrders,
            totalRevenue: totalRevenue[0]?.total || 0,
            totalUsers,
            totalProducts,
        },
        recentOrders,
    });
});
exports.getAllOrders = (0, errorHandler_1.asyncHandler)(async (_req, res, _next) => {
    const orders = await Order_1.default.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
});
exports.getAllUsers = (0, errorHandler_1.asyncHandler)(async (_req, res, _next) => {
    const users = await User_1.default.find().select('-password').sort({ createdAt: -1 });
    res.status(200).json({ success: true, users });
});
exports.createCategory = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const category = await Category_1.default.create(req.body);
    res.status(201).json({ success: true, category });
});
//# sourceMappingURL=adminController.js.map