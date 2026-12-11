"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeCartItem = exports.updateCartItem = exports.addToCart = exports.getCart = void 0;
const errorHandler_1 = require("../middleware/errorHandler");
// Cart is stored client-side via Zustand; server-side endpoints persist/validate
exports.getCart = (0, errorHandler_1.asyncHandler)(async (_req, res, _next) => {
    res.status(200).json({ success: true, items: [] });
});
exports.addToCart = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { productId, quantity } = req.body;
    if (!productId || !quantity) {
        throw new errorHandler_1.AppError('Product ID and quantity are required', 400);
    }
    res.status(200).json({
        success: true,
        item: { productId, quantity },
        message: 'Item added to cart',
    });
});
exports.updateCartItem = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { productId } = req.params;
    const { quantity } = req.body;
    if (!quantity || quantity < 0) {
        throw new errorHandler_1.AppError('Valid quantity is required', 400);
    }
    res.status(200).json({
        success: true,
        item: { productId, quantity },
        message: 'Cart updated',
    });
});
exports.removeCartItem = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { productId } = req.params;
    res.status(200).json({
        success: true,
        message: 'Item removed from cart',
    });
});
//# sourceMappingURL=cartController.js.map