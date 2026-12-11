"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateOrderStatus = exports.getOrderById = exports.getMyOrders = exports.createOrder = void 0;
const Order_1 = __importDefault(require("../models/Order"));
const Product_1 = __importDefault(require("../models/Product"));
const errorHandler_1 = require("../middleware/errorHandler");
exports.createOrder = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { email, phone, firstName, lastName, shippingAddress, billingAddress, paymentMethod, items, } = req.body;
    if (!items || items.length === 0) {
        throw new errorHandler_1.AppError('No items in order', 400);
    }
    let subtotal = 0;
    const orderItems = [];
    for (const item of items) {
        const product = await Product_1.default.findById(item.product);
        if (!product) {
            throw new errorHandler_1.AppError(`Product ${item.product} not found`, 404);
        }
        if (product.stockQuantity < item.quantity) {
            throw new errorHandler_1.AppError(`Insufficient stock for ${product.name}`, 400);
        }
        orderItems.push({
            product: product._id,
            name: product.name,
            image: product.images[0] || '',
            price: product.price,
            quantity: item.quantity,
        });
        subtotal += product.price * item.quantity;
    }
    const shipping = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    const order = await Order_1.default.create({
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
    });
    res.status(201).json({ success: true, order });
});
exports.getMyOrders = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const userId = req.query.userId;
    const query = {};
    if (userId)
        query.user = userId;
    if (req.query.email)
        query.email = req.query.email;
    const orders = await Order_1.default.find(query).sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
});
exports.getOrderById = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const order = await Order_1.default.findById(req.params.id).populate('items.product');
    if (!order) {
        throw new errorHandler_1.AppError('Order not found', 404);
    }
    res.status(200).json({ success: true, order });
});
exports.updateOrderStatus = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { status } = req.body;
    const order = await Order_1.default.findById(req.params.id);
    if (!order)
        throw new errorHandler_1.AppError('Order not found', 404);
    order.status = status;
    await order.save();
    res.status(200).json({ success: true, order });
});
//# sourceMappingURL=orderController.js.map