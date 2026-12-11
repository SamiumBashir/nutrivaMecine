"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cartController_1 = require("../controllers/cartController");
const router = express_1.default.Router();
router.get('/', cartController_1.getCart);
router.post('/items', cartController_1.addToCart);
router.patch('/items/:productId', cartController_1.updateCartItem);
router.delete('/items/:productId', cartController_1.removeCartItem);
exports.default = router;
//# sourceMappingURL=cart.js.map