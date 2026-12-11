"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.createProduct = exports.getCategories = exports.getFeaturedProducts = exports.getProductBySlug = exports.getAllProducts = void 0;
const Product_1 = __importDefault(require("../models/Product"));
const Category_1 = __importDefault(require("../models/Category"));
const errorHandler_1 = require("../middleware/errorHandler");
const db_1 = require("../config/db");
const mockProducts = [
    {
        id: '1',
        slug: 'daily-greens',
        name: 'Daily Greens',
        shortDescription: 'A foundational blend of nutrient-dense superfoods for everyday vitality.',
        description: 'Our Daily Greens formula combines 20+ organic superfoods including spirulina, chlorella, wheatgrass, and adaptogenic herbs. This comprehensive blend supports immune function, energy levels, and overall wellness with a single daily scoop.',
        price: 42,
        compareAtPrice: 52,
        category: { id: '1', name: 'Wellness', slug: 'wellness' },
        images: ['/assets/products/greens.jpg'],
        ingredients: ['Organic Spirulina', 'Organic Chlorella', 'Organic Wheatgrass', 'Organic Barley Grass', 'Ashwagandha', 'Turmeric'],
        benefits: ['Supports immune function', 'Boosts natural energy', 'Promotes detoxification', 'Rich in antioxidants'],
        stockQuantity: 100,
        sku: 'NUT-GR-001',
        featured: true,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: '2',
        slug: 'omega-balance',
        name: 'Omega Balance',
        shortDescription: 'Plant-based omega-3 sourced from algae for brain and heart health.',
        description: 'Pure, sustainable omega-3s from algae oil — no fishy aftertaste, no ocean contaminants. Each serving delivers 500mg of DHA and EPA in their most bioavailable forms for optimal cognitive and cardiovascular support.',
        price: 38,
        compareAtPrice: 45,
        category: { id: '2', name: 'Heart Health', slug: 'heart-health' },
        images: ['/assets/products/omega.jpg'],
        ingredients: ['Algae Oil (Schizochytrium sp.)', 'Mixed Tocopherols', 'Rosemary Extract'],
        benefits: ['Supports brain health', 'Promotes heart health', 'Reduces inflammation', 'Sustainable & vegan'],
        stockQuantity: 85,
        sku: 'NUT-OM-001',
        featured: true,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: '3',
        slug: 'adaptogen-complex',
        name: 'Adaptogen Complex',
        shortDescription: 'Stress-supporting botanicals to help your body adapt to daily demands.',
        description: 'A synergistic blend of five clinically-studied adaptogens: ashwagandha, rhodiola, holy basil, eleuthero, and schisandra. Formulated to support cortisol balance, mental clarity, and sustained energy without crashes.',
        price: 45,
        category: { id: '3', name: 'Stress Support', slug: 'stress-support' },
        images: ['/assets/products/adaptogens.jpg'],
        ingredients: ['KSM-66 Ashwagandha', 'Rhodiola Rosea', 'Holy Basil', 'Eleuthero Root', 'Schisandra Berry'],
        benefits: ['Supports stress resilience', 'Enhances mental clarity', 'Balances cortisol', 'Sustains energy levels'],
        stockQuantity: 75,
        sku: 'NUT-AD-001',
        featured: true,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: '4',
        slug: 'immunity-shield',
        name: 'Immunity Shield',
        shortDescription: 'Comprehensive immune defense with vitamins, minerals, and botanicals.',
        description: 'Targeted immune support combining vitamin C, vitamin D3, zinc, elderberry, and echinacea. Designed for daily use during seasonal changes or periods of increased stress.',
        price: 35,
        compareAtPrice: 42,
        category: { id: '4', name: 'Immune', slug: 'immune' },
        images: ['/assets/products/immunity.jpg'],
        ingredients: ['Vitamin C (Acerola Cherry)', 'Vitamin D3 (Lichen)', 'Zinc Picolinate', 'Elderberry Extract', 'Echinacea Purpurea'],
        benefits: ['Strengthens immune response', 'Antioxidant protection', 'Seasonal wellness support'],
        stockQuantity: 120,
        sku: 'NUT-IM-001',
        featured: false,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: '5',
        slug: 'sleep-restore',
        name: 'Sleep Restore',
        shortDescription: 'Natural sleep support with melatonin-free formula.',
        description: 'Gentle, non-habit forming sleep aid featuring magnesium glycinate, L-theanine, valerian root, and chamomile. Promotes relaxation and restorative sleep without morning grogginess.',
        price: 40,
        category: { id: '5', name: 'Sleep', slug: 'sleep' },
        images: ['/assets/products/sleep.jpg'],
        ingredients: ['Magnesium Glycinate', 'L-Theanine', 'Valerian Root', 'Chamomile', 'Passionflower'],
        benefits: ['Promotes relaxation', 'Supports sleep quality', 'Non-habit forming', 'No morning grogginess'],
        stockQuantity: 90,
        sku: 'NUT-SL-001',
        featured: false,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
    {
        id: '6',
        slug: 'digestive-aid',
        name: 'Digestive Aid',
        shortDescription: 'Digestive enzymes and probiotics for gut health.',
        description: 'Broad-spectrum digestive enzyme blend with 10 billion CFU probiotics. Supports nutrient absorption, reduces bloating, and promotes a healthy gut microbiome.',
        price: 32,
        compareAtPrice: 38,
        category: { id: '6', name: 'Digestion', slug: 'digestion' },
        images: ['/assets/products/digestion.jpg'],
        ingredients: ['Digestive Enzyme Blend', 'Bacillus Coagulans', 'Lactobacillus Acidophilus', 'Ginger Root', 'Peppermint Leaf'],
        benefits: ['Improves digestion', 'Reduces bloating', 'Supports gut microbiome', 'Enhances nutrient absorption'],
        stockQuantity: 110,
        sku: 'NUT-DI-001',
        featured: false,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    },
];
const mockCategories = [
    { id: '1', name: 'Wellness', slug: 'wellness', description: 'Daily wellness supplements' },
    { id: '2', name: 'Heart Health', slug: 'heart-health', description: 'Cardiovascular support' },
    { id: '3', name: 'Stress Support', slug: 'stress-support', description: 'Adaptogens and stress relief' },
    { id: '4', name: 'Immune', slug: 'immune', description: 'Immune system support' },
    { id: '5', name: 'Sleep', slug: 'sleep', description: 'Sleep and relaxation' },
    { id: '6', name: 'Digestion', slug: 'digestion', description: 'Digestive health' },
];
exports.getAllProducts = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const category = req.query.category;
    const sort = req.query.sort || 'newest';
    const search = req.query.search;
    if (!(0, db_1.isDBConnected)()) {
        let products = [...mockProducts];
        if (category) {
            products = products.filter(p => p.category.slug === category);
        }
        if (search) {
            const searchLower = search.toLowerCase();
            products = products.filter(p => p.name.toLowerCase().includes(searchLower) ||
                p.description.toLowerCase().includes(searchLower));
        }
        let sortOption = { createdAt: -1 };
        switch (sort) {
            case 'price-asc':
                sortOption = { price: 1 };
                break;
            case 'price-desc':
                sortOption = { price: -1 };
                break;
            case 'best-selling':
                sortOption = { createdAt: -1 };
                break;
            case 'rating':
                sortOption = { createdAt: -1 };
                break;
            default: sortOption = { createdAt: -1 };
        }
        if (sortOption.price === 1)
            products.sort((a, b) => a.price - b.price);
        else if (sortOption.price === -1)
            products.sort((a, b) => b.price - a.price);
        else
            products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        const skip = (page - 1) * limit;
        const paginatedProducts = products.slice(skip, skip + limit);
        return res.status(200).json({
            success: true,
            products: paginatedProducts,
            total: products.length,
            page,
            limit,
            totalPages: Math.ceil(products.length / limit),
        });
    }
    const query = { status: 'active' };
    if (category) {
        const cat = await Category_1.default.findOne({ slug: category });
        if (cat)
            query.category = cat._id;
        else
            query.category = new (require('mongoose').Types.ObjectId)('000000000000000000000000');
    }
    if (search) {
        query.$text = { $search: search };
    }
    let sortOption = { createdAt: -1 };
    switch (sort) {
        case 'price-asc':
            sortOption = { price: 1 };
            break;
        case 'price-desc':
            sortOption = { price: -1 };
            break;
        case 'best-selling':
            sortOption = { createdAt: -1 };
            break;
        case 'rating':
            sortOption = { createdAt: -1 };
            break;
        default: sortOption = { createdAt: -1 };
    }
    const skip = (page - 1) * limit;
    const [products, total] = await Promise.all([
        Product_1.default.find(query).sort(sortOption).skip(skip).limit(limit).populate('category'),
        Product_1.default.countDocuments(query),
    ]);
    res.status(200).json({
        success: true,
        products,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    });
});
exports.getProductBySlug = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    if (!(0, db_1.isDBConnected)()) {
        const product = mockProducts.find(p => p.slug === req.params.slug);
        if (!product)
            throw new errorHandler_1.AppError('Product not found', 404);
        return res.status(200).json({ success: true, product });
    }
    const product = await Product_1.default.findOne({ slug: req.params.slug, status: 'active' }).populate('category');
    if (!product)
        throw new errorHandler_1.AppError('Product not found', 404);
    res.status(200).json({ success: true, product });
});
exports.getFeaturedProducts = (0, errorHandler_1.asyncHandler)(async (_req, res, _next) => {
    if (!(0, db_1.isDBConnected)()) {
        const products = mockProducts.filter(p => p.featured);
        return res.status(200).json({ success: true, products });
    }
    const products = await Product_1.default.find({ featured: true, status: 'active' }).populate('category');
    res.status(200).json({ success: true, products });
});
exports.getCategories = (0, errorHandler_1.asyncHandler)(async (_req, res, _next) => {
    if (!(0, db_1.isDBConnected)()) {
        return res.status(200).json({ success: true, categories: mockCategories });
    }
    const categories = await Category_1.default.find();
    res.status(200).json({ success: true, categories });
});
// Admin-only controllers
exports.createProduct = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const product = await Product_1.default.create(req.body);
    res.status(201).json({ success: true, product });
});
exports.updateProduct = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    let product = await Product_1.default.findById(req.params.id);
    if (!product)
        throw new errorHandler_1.AppError('Product not found', 404);
    product = await Product_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.status(200).json({ success: true, product });
});
exports.deleteProduct = (0, errorHandler_1.asyncHandler)(async (req, res, _next) => {
    const product = await Product_1.default.findById(req.params.id);
    if (!product)
        throw new errorHandler_1.AppError('Product not found', 404);
    await product.deleteOne();
    res.status(200).json({ success: true, message: 'Product deleted' });
});
//# sourceMappingURL=productController.js.map