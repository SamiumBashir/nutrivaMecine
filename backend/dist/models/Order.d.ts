import mongoose, { Document } from 'mongoose';
export interface IOrder extends Document {
    orderNumber: string;
    user: mongoose.Types.ObjectId;
    email: string;
    phone: string;
    firstName: string;
    lastName: string;
    shippingAddress: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        address1: string;
        address2?: string;
        city: string;
        state: string;
        postalCode: string;
        country: string;
    };
    billingAddress?: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        address1: string;
        address2?: string;
        city: string;
        state: string;
        postalCode: string;
        country: string;
    };
    paymentMethod: string;
    items: {
        product: mongoose.Types.ObjectId;
        name: string;
        image: string;
        price: number;
        quantity: number;
    }[];
    subtotal: number;
    discount: number;
    shipping: number;
    tax: number;
    total: number;
    paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
    status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    createdAt: Date;
    updatedAt: Date;
}
declare const _default: mongoose.Model<IOrder, {}, {}, {}, mongoose.Document<unknown, {}, IOrder> & IOrder & {
    _id: mongoose.Types.ObjectId;
}, any>;
export default _default;
//# sourceMappingURL=Order.d.ts.map