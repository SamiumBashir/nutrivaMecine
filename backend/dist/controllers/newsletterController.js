"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.subscribe = void 0;
const errorHandler_1 = require("../middleware/errorHandler");
exports.subscribe = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const { email } = req.body;
    if (!email) {
        throw new errorHandler_1.AppError('Email is required', 400);
    }
    // In production, integrate with email service (Mailchimp, ConvertKit, etc.)
    console.log(`Newsletter signup: ${email}`);
    res.status(200).json({
        success: true,
        message: 'Successfully subscribed to newsletter',
    });
});
//# sourceMappingURL=newsletterController.js.map