import mongoose from 'mongoose'
import Category from '../models/Category'
import Product from '../models/Product'

const categories = [
  { name: 'Wellness', description: 'Daily wellness supplements' },
  { name: 'Heart Health', description: 'Cardiovascular support' },
  { name: 'Stress Support', description: 'Adaptogens and stress relief' },
  { name: 'Immune', description: 'Immune system support' },
  { name: 'Sleep', description: 'Sleep and relaxation' },
  { name: 'Digestion', description: 'Digestive health' },
]

const products = [
  {
    name: 'Daily Greens',
    shortDescription: 'A foundational blend of nutrient-dense superfoods for everyday vitality.',
    description: 'Our Daily Greens formula combines 20+ organic superfoods including spirulina, chlorella, wheatgrass, and adaptogenic herbs. This comprehensive blend supports immune function, energy levels, and overall wellness with a single daily scoop.',
    price: 42,
    compareAtPrice: 52,
    images: ['/assets/products/greens\.svg'],
    ingredients: ['Organic Spirulina', 'Organic Chlorella', 'Organic Wheatgrass', 'Organic Barley Grass', 'Ashwagandha', 'Turmeric'],
    benefits: ['Supports immune function', 'Boosts natural energy', 'Promotes detoxification', 'Rich in antioxidants'],
    stockQuantity: 100,
    sku: 'NUT-GR-001',
    featured: true,
    status: 'active',
    category: 'Wellness',
  },
  {
    name: 'Omega Balance',
    shortDescription: 'Plant-based omega-3 sourced from algae for brain and heart health.',
    description: 'Pure, sustainable omega-3s from algae oil — no fishy aftertaste, no ocean contaminants. Each serving delivers 500mg of DHA and EPA in their most bioavailable forms for optimal cognitive and cardiovascular support.',
    price: 38,
    compareAtPrice: 45,
    images: ['/assets/products/omega\.svg'],
    ingredients: ['Algae Oil (Schizochytrium sp.)', 'Mixed Tocopherols', 'Rosemary Extract'],
    benefits: ['Supports brain health', 'Promotes heart health', 'Reduces inflammation', 'Sustainable & vegan'],
    stockQuantity: 85,
    sku: 'NUT-OM-001',
    featured: true,
    status: 'active',
    category: 'Heart Health',
  },
  {
    name: 'Adaptogen Complex',
    shortDescription: 'Stress-supporting botanicals to help your body adapt to daily demands.',
    description: 'A synergistic blend of five clinically-studied adaptogens: ashwagandha, rhodiola, holy basil, eleuthero, and schisandra. Formulated to support cortisol balance, mental clarity, and sustained energy without crashes.',
    price: 45,
    images: ['/assets/products/adaptogens\.svg'],
    ingredients: ['KSM-66 Ashwagandha', 'Rhodiola Rosea', 'Holy Basil', 'Eleuthero Root', 'Schisandra Berry'],
    benefits: ['Supports stress resilience', 'Enhances mental clarity', 'Balances cortisol', 'Sustains energy levels'],
    stockQuantity: 75,
    sku: 'NUT-AD-001',
    featured: true,
    status: 'active',
    category: 'Stress Support',
  },
  {
    name: 'Immunity Shield',
    shortDescription: 'Comprehensive immune defense with vitamins, minerals, and botanicals.',
    description: 'Targeted immune support combining vitamin C, vitamin D3, zinc, elderberry, and echinacea. Designed for daily use during seasonal changes or periods of increased stress.',
    price: 35,
    compareAtPrice: 42,
    images: ['/assets/products/immunity\.svg'],
    ingredients: ['Vitamin C (Acerola Cherry)', 'Vitamin D3 (Lichen)', 'Zinc Picolinate', 'Elderberry Extract', 'Echinacea Purpurea'],
    benefits: ['Strengthens immune response', 'Antioxidant protection', 'Seasonal wellness support'],
    stockQuantity: 120,
    sku: 'NUT-IM-001',
    featured: false,
    status: 'active',
    category: 'Immune',
  },
  {
    name: 'Sleep Restore',
    shortDescription: 'Natural sleep support with melatonin-free formula.',
    description: 'Gentle, non-habit forming sleep aid featuring magnesium glycinate, L-theanine, valerian root, and chamomile. Promotes relaxation and restorative sleep without morning grogginess.',
    price: 40,
    images: ['/assets/products/sleep\.svg'],
    ingredients: ['Magnesium Glycinate', 'L-Theanine', 'Valerian Root', 'Chamomile', 'Passionflower'],
    benefits: ['Promotes relaxation', 'Supports sleep quality', 'Non-habit forming', 'No morning grogginess'],
    stockQuantity: 90,
    sku: 'NUT-SL-001',
    featured: false,
    status: 'active',
    category: 'Sleep',
  },
  {
    name: 'Digestive Aid',
    shortDescription: 'Digestive enzymes and probiotics for gut health.',
    description: 'Broad-spectrum digestive enzyme blend with 10 billion CFU probiotics. Supports nutrient absorption, reduces bloating, and promotes a healthy gut microbiome.',
    price: 32,
    compareAtPrice: 38,
    images: ['/assets/products/digestion\.svg'],
    ingredients: ['Digestive Enzyme Blend', 'Bacillus Coagulans', 'Lactobacillus Acidophilus', 'Ginger Root', 'Peppermint Leaf'],
    benefits: ['Improves digestion', 'Reduces bloating', 'Supports gut microbiome', 'Enhances nutrient absorption'],
    stockQuantity: 110,
    sku: 'NUT-DI-001',
    featured: false,
    status: 'active',
    category: 'Digestion',
  },
]

export const seedDatabase = async () => {
  try {
    // Clear existing data
    await Category.deleteMany({})
    await Product.deleteMany({})

    // Create categories
    const createdCategories = await Category.insertMany(categories)
    const categoryMap: Record<string, mongoose.Types.ObjectId> = {}
    createdCategories.forEach(cat => {
      categoryMap[cat.name] = cat._id
    })

    // Create products with category references
    const productsWithCategories = products.map(p => ({
      ...p,
      category: categoryMap[p.category],
    }))

    await Product.insertMany(productsWithCategories)

    console.log('Database seeded successfully!')
    console.log(`Created ${createdCategories.length} categories and ${products.length} products`)
  } catch (error) {
    console.error('Seeding error:', error)
    throw error
  }
}

// Run if called directly
if (require.main === module) {
  import('../config/db.js').then(({ connectDB }) => {
    connectDB().then(() => {
      seedDatabase().then(() => process.exit(0)).catch(() => process.exit(1))
    })
  })
}
