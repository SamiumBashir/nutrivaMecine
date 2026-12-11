"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const oauth_1 = require("../middleware/oauth");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
// Public routes
router.post('/register', oauth_1.register);
router.post('/login', oauth_1.login);
router.post('/forgot-password', oauth_1.forgotPassword);
router.post('/reset-password', oauth_1.resetPassword);
router.get('/verify-email', oauth_1.verifyEmail);
router.post('/send-verification-email', oauth_1.sendVerificationEmail);
router.get('/google', oauth_1.googleAuth);
router.get('/google/callback', oauth_1.googleAuthCallback);
// Protected routes
router.post('/logout', auth_1.protect, oauth_1.logout);
router.get('/me', auth_1.protect, oauth_1.getMe);
exports.default = router;
//# sourceMappingURL=oauth.js.map