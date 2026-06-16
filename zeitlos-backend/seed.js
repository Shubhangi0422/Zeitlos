const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const categoriesData = [
  {
    name: 'Oversized Tees',
    slug: 'oversized-tees',
    description: 'Premium heavy-knit drop shoulder t-shirts built for streetwear utility.'
  },
  {
    name: 'Graphic Tees',
    slug: 'graphic-tees',
    description: 'Bold screen printed visuals and typography inspired by sub-culture aesthetics.'
  },
  {
    name: 'Hoodies',
    slug: 'hoodies',
    description: 'Heavy loopback terry cotton hoodies with minimal structures and drop shoulder fits.'
  },
  {
    name: 'Sweatshirts',
    slug: 'sweatshirts',
    description: 'Mock necks and crewnecks engineered for cozy layering silhouettes.'
  },
  {
    name: 'Cargo Collection',
    slug: 'cargo-collection',
    description: 'Tactical cargo trousers and joggers designed with multi-pocket utilities.'
  }
];

const productsData = [
  // 1. Oversized Tees
  {
    name: 'Classic Oversized Tee',
    slug: 'classic-oversized-tee',
    description: 'Premium heavy-knit 240GSM cotton t-shirt with a relaxed drop shoulder fit. Created for comfortable everyday streetwear utility.',
    price: 35.0,
    images: ['https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600'],
    stock: 15,
    categorySlug: 'oversized-tees'
  },
  {
    name: 'Beige Oversized Tee',
    slug: 'beige-oversized-tee',
    description: 'Laidback luxury tee in a warm sand beige shade. Heavy loop cotton with signature minimal front branding.',
    price: 38.0,
    images: ['https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=600'],
    stock: 12,
    categorySlug: 'oversized-tees'
  },
  {
    name: 'Midnight Acid Tee',
    slug: 'midnight-acid-tee',
    description: 'Acid wash finish oversized tee. Featuring structural seams and a heavyweight ribbed crew neck collar.',
    price: 40.0,
    images: ['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=600'],
    stock: 8,
    categorySlug: 'oversized-tees'
  },
  // 2. Graphic Tees
  {
    name: 'Tokyo Graphic Tee',
    slug: 'tokyo-graphic-tee',
    description: 'Front Tokyo typography graphic print tee. Bold screen printed visual inspired by sub-culture skate aesthetics.',
    price: 42.0,
    images: ['https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600'],
    stock: 14,
    categorySlug: 'graphic-tees'
  },
  {
    name: 'Cyber Punk Print Tee',
    slug: 'cyber-punk-print-tee',
    description: 'High-contrast back graphic print on heavy black cotton. Clean structural fits engineered for active urban lifestyle.',
    price: 45.0,
    images: ['https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&q=80&w=600'],
    stock: 10,
    categorySlug: 'graphic-tees'
  },
  // 3. Hoodies
  {
    name: 'Sand Streetwear Hoodie',
    slug: 'sand-streetwear-hoodie',
    description: 'Heavy loopback French terry cotton hoodie. Featuring double-lined hoods, drop shoulders, and no drawstring minimal collar structure.',
    price: 75.0,
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600'],
    stock: 12,
    categorySlug: 'hoodies'
  },
  {
    name: 'Vintage Grey Hoodie',
    slug: 'vintage-grey-hoodie',
    description: 'Distressed edge vintage grey hoodie. Premium heavy weight fabric providing ultimate warmth and a structured draping profile.',
    price: 78.0,
    images: ['https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&q=80&w=600'],
    stock: 9,
    categorySlug: 'hoodies'
  },
  // 4. Sweatshirts
  {
    name: 'Midnight Green Crew',
    slug: 'midnight-green-crew',
    description: 'Deep pine green sweatshirt in loopback terry cotton. Minimalist ribbed crew neck collar and clean cuffs.',
    price: 65.0,
    images: ['https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=600'],
    stock: 18,
    categorySlug: 'sweatshirts'
  },
  // 5. Cargo Wear
  {
    name: 'Olive Utility Cargo',
    slug: 'olive-utility-cargo',
    description: 'Premium tactical cargo trousers in dark olive. Designed with 6 pockets, adjustable ankle drawcords, and custom hardware buckles.',
    price: 90.0,
    images: ['https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&q=80&w=600'],
    stock: 14,
    categorySlug: 'cargo-collection'
  }
];

async function main() {
  console.log('Starting seed...');
  
  // Clear out database products and categories
  await prisma.product.deleteMany({});
  await prisma.category.deleteMany({});
  
  console.log('Database cleared.');

  const slugToIdMap = {};

  // Insert categories
  for (const cat of categoriesData) {
    const createdCat = await prisma.category.create({
      data: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description
      }
    });
    console.log(`Created category: ${createdCat.name}`);
    slugToIdMap[cat.slug] = createdCat.id;
  }

  // Insert products
  for (const prod of productsData) {
    const categoryId = slugToIdMap[prod.categorySlug];
    if (!categoryId) {
      console.warn(`Could not find category ID for slug: ${prod.categorySlug}`);
      continue;
    }

    const createdProd = await prisma.product.create({
      data: {
        name: prod.name,
        slug: prod.slug,
        description: prod.description,
        price: prod.price,
        images: prod.images,
        stock: prod.stock,
        categoryId: categoryId
      }
    });
    console.log(`Created product: ${createdProd.name}`);
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
