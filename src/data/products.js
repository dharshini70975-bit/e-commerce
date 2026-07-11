export const categories = [
  { id: 'all', name: 'All Products' },
  { id: 'electronics', name: 'Electronics' },
  { id: 'fashion', name: 'Fashion & Apparel' },
  { id: 'jewelry', name: 'Jewelry & Accessories' },
  { id: 'home', name: 'Home & Living' }
];

export const products = [
  {
    id: 1,
    name: 'AuraSound Max Wireless Headphones',
    category: 'electronics',
    price: 299.99,
    discountPrice: 249.99,
    rating: 4.8,
    reviewsCount: 124,
    badge: 'Best Seller',
    featured: true,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Immerse yourself in pure acoustic luxury. The AuraSound Max features hybrid active noise cancellation, custom-tuned high-fidelity dynamic drivers, and a plush memory foam design for all-day wearing comfort. With up to 50 hours of battery life, experience sound like never before.',
    features: [
      'Hybrid Active Noise Cancellation (ANC)',
      'High-Resolution Audio certified with LDAC support',
      '50-hour battery life with fast charge (10 mins = 5 hours)',
      'Multipoint connection to switch between two devices seamlessly',
      'Plush protein leather and memory foam ear cushions'
    ],
    specs: {
      'Driver Size': '40 mm Dynamic',
      'Frequency Response': '4Hz - 40kHz',
      'Bluetooth Version': 'Bluetooth 5.2',
      'Weight': '250g',
      'Warranty': '2 Years Official'
    },
    reviews: [
      { id: 1, author: 'Alex M.', rating: 5, comment: 'Absolutely stunning sound signature. The ANC blocks out all office chatter.', date: '3 days ago' },
      { id: 2, author: 'Sophia K.', rating: 4, comment: 'Very comfortable for long hours. Battery life is as advertised. Highly recommend.', date: '1 week ago' }
    ],
    inStock: true,
    stockCount: 15
  },
  {
    id: 2,
    name: 'Chronos Horizon Smartwatch v2',
    category: 'electronics',
    price: 199.99,
    rating: 4.6,
    reviewsCount: 89,
    badge: 'New Arrival',
    featured: true,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Track your health, manage your notifications, and keep time in style. The Chronos Horizon v2 combines an elegant circular AMOLED display with advanced optical bio-sensors for heart rate, blood oxygen, and sleep tracking. Finished with a durable sapphire glass face and stainless steel casing.',
    features: [
      '1.43" Always-On AMOLED Touch Display',
      'Comprehensive 24/7 Health and Sleep Monitoring',
      'Over 100 sports tracking modes with built-in GPS',
      '5 ATM water resistance (up to 50 meters)',
      '14-day typical usage battery life'
    ],
    specs: {
      'Display': '1.43" AMOLED (466x466 px)',
      'Case Size': '46 mm Stainless Steel',
      'Sensors': 'Optical HR, SpO2, Accelerometer, Gyroscope',
      'Battery': '450 mAh',
      'OS Compatibility': 'iOS & Android'
    },
    reviews: [
      { id: 1, author: 'Daniel T.', rating: 5, comment: 'The display is super bright even in direct sunlight. Heart rate tracking is very accurate.', date: '5 days ago' },
      { id: 2, author: 'Emma L.', rating: 4, comment: 'Battery lasts me easily 10 days with heavy usage. Design looks very premium.', date: '2 weeks ago' }
    ],
    inStock: true,
    stockCount: 8
  },
  {
    id: 3,
    name: 'NeoBuds Pro Wireless Earbuds',
    category: 'electronics',
    price: 129.99,
    rating: 4.5,
    reviewsCount: 76,
    badge: 'Popular',
    featured: false,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'True wireless freedom meets high-fidelity audio. NeoBuds Pro are engineered with active noise cancellation, custom dynamic drivers, and IPX7 sweat resistance. Features smart touch controls and a pocket-sized wireless charging case.',
    features: [
      'Smart Dynamic Active Noise Cancellation',
      'IPX7 Sweat and Water Resistance rating',
      'Up to 30 hours of playtime with charging case',
      'Dual mic environmental noise cancellation for calls',
      'Fast Qi Wireless Charging compatible case'
    ],
    specs: {
      'Driver Size': '10 mm Carbon Composite',
      'Battery Life': '6 hours (buds) + 24 hours (case)',
      'Waterproof': 'IPX7 certified',
      'Connection': 'Bluetooth 5.3',
      'Charging Port': 'USB Type-C'
    },
    reviews: [
      { id: 1, author: 'Marcus V.', rating: 5, comment: 'Amazing bass response and they stay locked in my ears during intense workouts.', date: '1 month ago' }
    ],
    inStock: true,
    stockCount: 22
  },
  {
    id: 4,
    name: 'Zenith Premium Leather Jacket',
    category: 'fashion',
    price: 349.99,
    discountPrice: 289.99,
    rating: 4.9,
    reviewsCount: 42,
    badge: 'Limited Edition',
    featured: true,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'A timeless silhouette meets modern styling. The Zenith leather jacket is handcrafted from premium full-grain lambskin leather that develops a beautiful unique patina over time. Fully lined with breathable satin, finished with gunmetal YKK hardware.',
    features: [
      '100% full-grain lambskin leather exterior',
      'Silky smooth satin internal lining',
      'Reinforced stitching along main seams',
      'Heavy-duty YKK gunmetal zippers',
      'Two zippered hand pockets and two inner pockets'
    ],
    specs: {
      'Material': 'Full-grain lambskin',
      'Hardware': 'YKK Gunmetal finish',
      'Fit': 'Slim-fit / Modern',
      'Care': 'Professional leather clean only',
      'Origin': 'Handcrafted in Italy'
    },
    reviews: [
      { id: 1, author: 'Christian R.', rating: 5, comment: 'The leather is soft as butter. Fitting is absolutely perfect. Worth every penny.', date: '1 week ago' },
      { id: 2, author: 'Nadia B.', rating: 5, comment: 'Exquisite stitching details. Smells wonderful and looks very stylish.', date: '3 weeks ago' }
    ],
    inStock: true,
    stockCount: 5
  },
  {
    id: 5,
    name: 'Urban Wanderer Canvas Backpack',
    category: 'fashion',
    price: 79.99,
    rating: 4.4,
    reviewsCount: 154,
    badge: 'Popular',
    featured: false,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1577733966973-d680bffd2e69?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Designed for daily commutes and weekend adventures. The Urban Wanderer is crafted from water-resistant, high-density cotton canvas and detailed with genuine leather straps. Features a padded 15.6" laptop compartment and multiple utility organizers.',
    features: [
      'Water-repellent heavy canvas with cowhide leather trims',
      'Padded sleeve fits laptops up to 15.6 inches',
      'Magnetic buckle straps for quick access',
      'Breathable mesh backing for comfort',
      'Dual side pockets for water bottles or umbrellas'
    ],
    specs: {
      'Capacity': '25 Liters',
      'Dimensions': '18" x 12" x 6"',
      'Material': 'Cotton Canvas & Leather',
      'Laptop Pocket': 'Up to 15.6"',
      'Weight': '850g'
    },
    reviews: [
      { id: 1, author: 'Liam G.', rating: 4, comment: 'Spacious and looks cool. The canvas feels very tough and holds up in light rain.', date: '2 weeks ago' }
    ],
    inStock: true,
    stockCount: 30
  },
  {
    id: 6,
    name: 'Eclipse Classic Aviator Sunglasses',
    category: 'fashion',
    price: 119.99,
    rating: 4.7,
    reviewsCount: 63,
    badge: '',
    featured: false,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'A style statement that never fades. Featuring ultralight titanium frames and polarized lenses that provide 100% UV400 protection. The anti-reflective coating ensures crisp, clear vision in all light conditions.',
    features: [
      'Ultralight, flexible titanium frame',
      'Polarized TAC lenses with UV400 protection',
      'Anti-scratch and anti-reflective lens coating',
      'Adjustable silicone nose pads for tailored fit',
      'Includes premium leather case and cleaning cloth'
    ],
    specs: {
      'Frame Material': 'Titanium Alloy',
      'Lens Technology': 'Polarized TAC',
      'UV Rating': 'UV400 (100% UVA/UVB)',
      'Frame Width': '142 mm',
      'Lens Height': '50 mm'
    },
    reviews: [
      { id: 1, author: 'Sarah W.', rating: 5, comment: 'So light I forget I am wearing them. Polarized effect is amazing.', date: '1 month ago' }
    ],
    inStock: true,
    stockCount: 18
  },
  {
    id: 7,
    name: 'Aeropace Minimalist Sneakers',
    category: 'fashion',
    price: 149.99,
    discountPrice: 129.99,
    rating: 4.6,
    reviewsCount: 112,
    badge: 'Hot Seller',
    featured: true,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Experience lightweight motion. Constructed with a breathable knit upper and responsive foam outsole, the Aeropace sneakers offer custom cushioning for daily wear. Styled with clean, modern lines to pair with activewear or casual denim.',
    features: [
      'Breathable, seamless fly-knit upper',
      'Responsive energy-return midsole',
      'Ortholite antimicrobial cushioned insole',
      'Slip-resistant rubber traction pods',
      'Recycled materials in upper construction'
    ],
    specs: {
      'Upper': 'Polyester Fly-knit',
      'Midsole': 'Superfoam EVA',
      'Outsole': 'Carbon Rubber',
      'Weight': '210g (per shoe)',
      'Terrain': 'Road / Casual'
    },
    reviews: [
      { id: 1, author: 'James P.', rating: 4, comment: 'Extremely comfortable. Like walking on clouds. True to size.', date: '2 days ago' },
      { id: 2, author: 'Chloe M.', rating: 5, comment: 'Sleek design. I get compliments all the time.', date: '1 month ago' }
    ],
    inStock: true,
    stockCount: 12
  },
  {
    id: 8,
    name: 'Helios 18K Gold Solitaire Ring',
    category: 'jewelry',
    price: 799.99,
    discountPrice: 699.99,
    rating: 4.9,
    reviewsCount: 38,
    badge: 'Luxury',
    featured: true,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'A brilliant token of elegance. The Helios features a certified, conflict-free round brilliant-cut diamond held in an intricate 18K solid yellow gold 4-prong setting. The band features a slender, polished profile that makes the centerpiece stand out.',
    features: [
      '18K solid yellow gold band (hallmarked)',
      '0.75-carat round brilliant-cut diamond',
      'Conflict-free and ethically sourced diamond',
      'Color grade: G, Clarity grade: VS2',
      'Includes IGI Diamond Certificate'
    ],
    specs: {
      'Metal Type': '18K Yellow Gold',
      'Gemstone': 'Natural Diamond',
      'Carat Weight': '0.75 ct',
      'Cut Grade': 'Excellent',
      'Band Width': '1.8 mm'
    },
    reviews: [
      { id: 1, author: 'Arthur D.', rating: 5, comment: 'Proposed with this ring. She was absolutely blown away. Diamond sparkles beautifully.', date: '2 weeks ago' },
      { id: 2, author: 'Isabella F.', rating: 5, comment: 'Stunning craftsmanship. The gold setting feels very secure.', date: '1 month ago' }
    ],
    inStock: true,
    stockCount: 3
  },
  {
    id: 9,
    name: 'Aethera Silver Link Bracelet',
    category: 'jewelry',
    price: 149.99,
    rating: 4.7,
    reviewsCount: 29,
    badge: '',
    featured: false,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Add a touch of modern minimalism to your wrist. The Aethera bracelet features chunky yet lightweight interconnected links cast in polished 925 sterling silver. Finished with a sturdy, integrated custom hook clasp.',
    features: [
      'Genuine 925 Sterling Silver construction',
      'High-polish rhodium coating prevents tarnishing',
      'Interlocking geometric link configuration',
      'Secure designer fold-over clasp',
      'Nickel-free and hypoallergenic'
    ],
    specs: {
      'Material': '925 Sterling Silver',
      'Finish': 'Rhodium Plated',
      'Length': '7.5 inches (19 cm)',
      'Link Width': '6 mm',
      'Weight': '18g'
    },
    reviews: [
      { id: 1, author: 'Taylor S.', rating: 5, comment: 'Nice weight and shine. Looks great stacked or alone.', date: '3 weeks ago' }
    ],
    inStock: true,
    stockCount: 14
  },
  {
    id: 10,
    name: 'Vanguard Chronograph Rose Gold Watch',
    category: 'jewelry',
    price: 450.00,
    discountPrice: 395.00,
    rating: 4.8,
    reviewsCount: 51,
    badge: 'Popular',
    featured: true,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Precision mechanical engineering meeting luxury aesthetic. The Vanguard Chronograph features dual sub-dials, date display window, and indices encased in 18K rose gold-plated surgical steel. Styled with a croc-embossed dark brown Italian leather strap.',
    features: [
      'Japanese Citizen Miyota Quartz Movement',
      '18K rose gold-plated 316L stainless steel case',
      'Genuine Italian calfskin leather strap',
      'Scratch-resistant mineral crystal window',
      'Chronograph stopwatch functions with split-time'
    ],
    specs: {
      'Movement': 'Miyota Japanese Quartz',
      'Case Diameter': '42 mm',
      'Water Resistance': '50 meters (5 ATM)',
      'Strap Width': '20 mm',
      'Glass Type': 'Hardened Mineral'
    },
    reviews: [
      { id: 1, author: 'William B.', rating: 5, comment: 'The rose gold color looks incredibly rich. Very reliable timepiece.', date: '1 month ago' },
      { id: 2, author: 'Victoria R.', rating: 4, comment: 'Gave this to my husband as an anniversary gift. He loves the details.', date: '2 months ago' }
    ],
    inStock: true,
    stockCount: 6
  },
  {
    id: 11,
    name: 'Stella Diamond Pendant Necklace',
    category: 'jewelry',
    price: 599.99,
    rating: 4.8,
    reviewsCount: 22,
    badge: 'Exclusive',
    featured: false,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Capture the stars. The Stella pendant displays a cluster of micropavé diamonds configured in an celestial starburst design. Cast in 18K white gold, the pendant is suspended from a delicate, adjustable matching chain.',
    features: [
      '18K solid white gold chain and pendant',
      'Micropavé natural diamonds (0.45 total carat weight)',
      'Adjustable cable chain with secure lobster claw clasp',
      'Hypoallergenic, lead-free and nickel-free',
      'Elegant wooden jewelry gift box included'
    ],
    specs: {
      'Material': '18K White Gold',
      'Gemstones': 'Natural Micropavé Diamonds',
      'Carat Weight': '0.45 tcw',
      'Chain Length': '16 - 18 inches (adjustable)',
      'Clasp Type': 'Lobster Clasp'
    },
    reviews: [
      { id: 1, author: 'Grace H.', rating: 5, comment: 'Stunning necklace. The starburst design catches light beautifully.', date: '3 weeks ago' }
    ],
    inStock: true,
    stockCount: 4
  },
  {
    id: 12,
    name: 'Halcyon Minimalist Ceramic Vase',
    category: 'home',
    price: 49.99,
    rating: 4.5,
    reviewsCount: 115,
    badge: '',
    featured: false,
    image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Add a sense of calm to your interior styling. The Halcyon vase is hand-thrown in coarse terracotta clay and finished with a textured, milky-white matte glaze. Ideal for display of dry botanicals, pampas grass, or as a standalone sculptural piece.',
    features: [
      'Hand-thrown ceramic construction',
      'Raw earthy clay base with matte white glaze top',
      'Textured finish creates beautiful organic details',
      'Watertight interior lining allows fresh flowers',
      'Padded base points protect table surfaces'
    ],
    specs: {
      'Material': 'Terracotta Ceramic',
      'Glaze': 'Matte Milky-White',
      'Height': '10.5 inches (26.6 cm)',
      'Diameter': '5.2 inches (13.2 cm)',
      'Weight': '1.2 kg'
    },
    reviews: [
      { id: 1, author: 'Mason C.', rating: 5, comment: 'Beautiful texture. Looks like a high-end designer piece at a fraction of the cost.', date: '1 month ago' }
    ],
    inStock: true,
    stockCount: 25
  },
  {
    id: 13,
    name: 'Helios Modern Arc Desk Lamp',
    category: 'home',
    price: 89.99,
    discountPrice: 74.99,
    rating: 4.6,
    reviewsCount: 78,
    badge: 'Popular',
    featured: true,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Illumination tailored for productivity. The Helios features an adjustable brushed-brass gooseneck and weighted concrete base. Comes with an energy-efficient dimmable warm LED bulb and features touch-activated controls on the power cord.',
    features: [
      'Brushed brass metal arch frame',
      'Heavy, textured industrial concrete base',
      'Dimmable warm LED bulb (2700K color temp) included',
      'Braided fabric cord with inline touch control dial',
      '360-degree rotation of the lamp shade'
    ],
    specs: {
      'Base Material': 'Cast Concrete',
      'Frame Material': 'Brass-plated Iron',
      'Bulb Base': 'E26 screw type',
      'Cord Length': '6.5 feet (2 meters)',
      'Power Consumption': '9W LED (equivalent to 60W standard)'
    },
    reviews: [
      { id: 1, author: 'Noah E.', rating: 5, comment: 'Perfect addition to my workspace. Dimmable dial works smoothly.', date: '1 week ago' },
      { id: 2, author: 'Aria J.', rating: 4, comment: 'Love the concrete base. Very stable and stylish lamp.', date: '3 weeks ago' }
    ],
    inStock: true,
    stockCount: 16
  },
  {
    id: 14,
    name: 'Serene Botanical Scented Candle Set',
    category: 'home',
    price: 39.99,
    rating: 4.8,
    reviewsCount: 142,
    badge: 'Gift Choice',
    featured: false,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1596433809252-260c2745dfdd?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Transform your space into a peaceful sanctuary. This luxury set includes three uniquely scented candles: French Lavender & Chamomile, Fig Tree & Vetiver, and Amber Wood & Cedar. Poured from eco-friendly soy wax in beautiful frosted amber glass jars.',
    features: [
      '100% natural, biodegradable soy wax',
      'Pure therapeutic-grade essential oil fragrance blends',
      'Lead-free natural wood wicks that crackle when lit',
      '45-hour clean burn time per candle',
      'Frosted amber glass jars with bamboo lids'
    ],
    specs: {
      'Wax Weight': '7 oz (200g) per candle',
      'Total Burn Time': '135 Hours (set total)',
      'Fragrances': 'Lavender, Fig, Amberwood',
      'Wick Type': 'Natural Crackling Wood',
      'Dimensions': '3.2" x 2.8" per jar'
    },
    reviews: [
      { id: 1, author: 'Lily R.', rating: 5, comment: 'The wood wicks crackle just like a tiny fireplace. Scent throws are incredibly cozy.', date: '4 days ago' }
    ],
    inStock: true,
    stockCount: 40
  },
  {
    id: 15,
    name: 'Ergoflow Pro Mesh Office Chair',
    category: 'home',
    price: 289.99,
    discountPrice: 249.99,
    rating: 4.7,
    reviewsCount: 95,
    badge: 'Ergonomic',
    featured: true,
    image: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'Engineered for long-hours support. Ergoflow Pro features dynamic lumbar support, adaptive 3D armrests, and high-elasticity breathable mesh that prevents heat buildup. Features responsive seat tilt and lock controls.',
    features: [
      'Self-adjusting dynamic auto-fit lumbar support',
      '3D adjustable armrests (height, angle, depth)',
      'Breathable, premium mesh back and seat pad',
      'Class 4 explosion-proof gas lift cylinder',
      'Heavy-duty aluminum alloy 5-star roller base'
    ],
    specs: {
      'Weight Capacity': '300 lbs (136 kg)',
      'Recline Angle': '90 - 135 degrees',
      'Gas Lift Class': 'Class 4 cylinder',
      'Frame Material': 'Nylon composite & Aluminum',
      'Casters': '60 mm PU silenced casters'
    },
    reviews: [
      { id: 1, author: 'Ethan V.', rating: 5, comment: 'My lower back pain disappeared after a week. Easily adjustable to fit my desk height.', date: '1 month ago' },
      { id: 2, author: 'Hannah L.', rating: 4, comment: 'Excellent build quality, assembly took 20 minutes. Mesh keeps me cool.', date: '2 months ago' }
    ],
    inStock: true,
    stockCount: 7
  },
  {
    id: 16,
    name: 'Astral Brass Table Clock',
    category: 'home',
    price: 65.00,
    rating: 4.3,
    reviewsCount: 33,
    badge: '',
    featured: false,
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&auto=format&fit=crop&q=80'
    ],
    description: 'An elegant mechanical accent. The Astral table clock features exposed golden gear movements under a hand-polished mineral glass dome, supported by a heavy brushed-brass pedestal. Operates silently without clicking noises.',
    features: [
      'Exposed skeleton mechanical gears design',
      'Solid brushed brass supporting body',
      'Silent sweeping quartz clock movement (no ticking)',
      'Curved optical mineral glass dome',
      'Runs on a single AA battery (included)'
    ],
    specs: {
      'Body Material': 'Brushed Brass & Glass',
      'Movement': 'Silent Sweep Quartz',
      'Dimensions': '6" x 4.5" x 3"',
      'Battery Type': '1 x AA Alkaline',
      'Weight': '600g'
    },
    reviews: [
      { id: 1, author: 'Oliver T.', rating: 4, comment: 'Very interesting piece. Looks great on my bookshelf. Silent movement is great.', date: '2 weeks ago' }
    ],
    inStock: false,
    stockCount: 0
  }
];
