"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const adminController_1 = require("../controllers/adminController");
const auth_1 = require("../middleware/auth");
const router = express_1.default.Router();
router.use(auth_1.protect, (0, auth_1.authorize)('admin'));
router.get('/dashboard', adminController_1.getDashboardStats);
router.get('/orders', adminController_1.getAllOrders);
router.get('/users', adminController_1.getAllUsers);
exports.default = router;
//# sourceMappingURL=admin.js.map