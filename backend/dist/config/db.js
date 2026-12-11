"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.isDBConnected = exports.connectDB = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
let isConnected = false;
const connectDB = async () => {
    if (isConnected)
        return true;
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/nutriva';
    try {
        const conn = await mongoose_1.default.connect(MONGODB_URI, {
            serverSelectionTimeoutMS: 5000,
        });
        isConnected = true;
        console.log(`MongoDB connected: ${conn.connection.host}`);
        return true;
    }
    catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.warn('MongoDB connection failed:', message);
        return false;
    }
};
exports.connectDB = connectDB;
const isDBConnected = () => isConnected;
exports.isDBConnected = isDBConnected;
exports.default = mongoose_1.default;
//# sourceMappingURL=db.js.map