import mongoose, { Document } from 'mongoose';
export interface IProduct extends Document {
    slug: string;
    name: string;
    shortDescription: string;
    description: string;
    price: number;
    compareAtPrice?: number;
    category: mongoose.Types.ObjectId;
    images: string[];
    ingredients: string[];
    benefits: string[];
    stockQuantity: number;
    sku: string;
    featured: boolean;
    status: 'active' | 'draft' | 'archived';
    seoTitle?: string;
    seoDescription?: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const _default: mongoose.Model<IProduct, {}, {}, {}, mongoose.Document<unknown, {}, IProduct> & IProduct & {
    _id: mongoose.Types.ObjectId;
}, any>;
export default _default;
//# sourceMappingURL=Product.d.ts.map