import { computeSellingPrice } from "@/lib/pricing";

const img = (id, extra = "") =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80${extra}`;

export const DEMO_CATEGORIES = [
  {
    id: "cat-unisex",
    name: "Unisex",
    slug: "unisex",
    description: "Fragrances composed to wear beyond gender.",
    isActive: true,
    image: { url: img("photo-1594035913389-7e3c1ba0c0c0"), alt: "Unisex category" },
  },
  {
    id: "cat-women",
    name: "Women",
    slug: "women",
    description: "Floral, soft, and luminous compositions.",
    isActive: true,
    image: { url: img("photo-1541643600914-78b084683601"), alt: "Women category" },
  },
  {
    id: "cat-men",
    name: "Men",
    slug: "men",
    description: "Wood, spice, and clean citrus structures.",
    isActive: true,
    image: { url: img("photo-1523293182086-7651a12378bb"), alt: "Men category" },
  },
];

const products = [
  {
    id: "prod-ember",
    name: "Nyvor Ember",
    slug: "nyvor-ember",
    shortDescription: "Warm woods and a quiet spark of spice.",
    description:
      "Demo product. Nyvor Ember is a placeholder unisex fragrance built around cedar, amber and black pepper. Final notes and prices will be supplied by the store owner.",
    categoryId: "cat-unisex",
    gender: "unisex",
    fragranceFamily: "Woody amber",
    topNotes: "Black pepper, bergamot",
    middleNotes: "Cedar, incense",
    baseNotes: "Amber, musk",
    sizes: [
      { label: "30 ml", mrp: 2490 },
      { label: "50 ml", mrp: 3890 },
    ],
    images: [
      { url: img("photo-1541643600914-78b084683601"), alt: "Nyvor Ember bottle", isPrimary: true, sortOrder: 0 },
      { url: img("photo-1592945403244-b3fbafd7f539"), alt: "Nyvor Ember detail", sortOrder: 1 },
    ],
    mrp: 3890,
    discountType: "percentage",
    discountValue: 10,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
    stockStatus: "in_stock",
    createdAt: "2026-01-12T00:00:00.000Z",
  },
  {
    id: "prod-rain",
    name: "Nyvor Rain",
    slug: "nyvor-rain",
    shortDescription: "Clean air after rain, with pale florals.",
    description:
      "Demo product. A light aquatic composition. This is sample catalogue content, not a finished formula claim.",
    categoryId: "cat-unisex",
    gender: "unisex",
    fragranceFamily: "Fresh aquatic",
    topNotes: "Dewy citrus, rain accord",
    middleNotes: "White tea, lily",
    baseNotes: "Soft musk",
    sizes: [{ label: "50 ml", mrp: 3490 }],
    images: [
      { url: img("photo-1594035913389-7e3c1ba0c0c0"), alt: "Nyvor Rain bottle", isPrimary: true, sortOrder: 0 },
    ],
    mrp: 3490,
    discountType: "none",
    discountValue: 0,
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
    stockStatus: "in_stock",
    createdAt: "2026-02-02T00:00:00.000Z",
  },
  {
    id: "prod-noir",
    name: "Nyvor Noir",
    slug: "nyvor-noir",
    shortDescription: "Night-leaning woods with leather warmth.",
    description:
      "Demo product. Nyvor Noir is a placeholder men's fragrance for layout and WhatsApp flow testing.",
    categoryId: "cat-men",
    gender: "men",
    fragranceFamily: "Woody leather",
    topNotes: "Cardamom",
    middleNotes: "Vetiver, leather",
    baseNotes: "Tonka, smoke",
    sizes: [
      { label: "50 ml", mrp: 4290 },
      { label: "100 ml", mrp: 6290 },
    ],
    images: [
      { url: img("photo-1523293182086-7651a12378bb"), alt: "Nyvor Noir bottle", isPrimary: true, sortOrder: 0 },
    ],
    mrp: 4290,
    discountType: "fixed",
    discountValue: 400,
    isFeatured: false,
    isBestSeller: true,
    isActive: true,
    stockStatus: "limited",
    createdAt: "2026-02-18T00:00:00.000Z",
  },
  {
    id: "prod-bloom",
    name: "Nyvor Bloom",
    slug: "nyvor-bloom",
    shortDescription: "Soft petals with a creamy dry-down.",
    description:
      "Demo product. A feminine-leaning floral placeholder. No ingredient or performance claims are made.",
    categoryId: "cat-women",
    gender: "women",
    fragranceFamily: "Floral",
    topNotes: "Pear, peony",
    middleNotes: "Rose, jasmine",
    baseNotes: "Sandalwood, vanilla",
    sizes: [{ label: "50 ml", mrp: 3790 }],
    images: [
      { url: img("photo-1587017539504-67cfbddac469"), alt: "Nyvor Bloom bottle", isPrimary: true, sortOrder: 0 },
    ],
    mrp: 3790,
    discountType: "percentage",
    discountValue: 15,
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
    stockStatus: "in_stock",
    createdAt: "2026-03-01T00:00:00.000Z",
  },
  {
    id: "prod-coast",
    name: "Nyvor Coast",
    slug: "nyvor-coast",
    shortDescription: "Salt air, citrus peel, sun-warmed skin.",
    description:
      "Demo product. A coastal unisex placeholder used to demonstrate the catalogue grid.",
    categoryId: "cat-unisex",
    gender: "unisex",
    fragranceFamily: "Citrus aromatic",
    topNotes: "Yuzu, sea salt",
    middleNotes: "Neroli, rosemary",
    baseNotes: "Driftwood",
    sizes: [{ label: "30 ml", mrp: 2190 }],
    images: [
      { url: img("photo-1615634260167-c8cdede054de"), alt: "Nyvor Coast bottle", isPrimary: true, sortOrder: 0 },
    ],
    mrp: 2190,
    discountType: "none",
    discountValue: 0,
    isFeatured: false,
    isBestSeller: false,
    isActive: true,
    stockStatus: "in_stock",
    createdAt: "2026-03-21T00:00:00.000Z",
  },
  {
    id: "prod-velvet",
    name: "Nyvor Velvet",
    slug: "nyvor-velvet",
    shortDescription: "Powdered iris and warm vanilla silk.",
    description:
      "Demo product. Nyvor Velvet is sample content for product detail and related-product layouts.",
    categoryId: "cat-women",
    gender: "women",
    fragranceFamily: "Powdery oriental",
    topNotes: "Aldehyde, bergamot",
    middleNotes: "Iris, orris",
    baseNotes: "Vanilla, musk",
    sizes: [{ label: "50 ml", mrp: 4590 }],
    images: [
      { url: img("photo-1458538977777-0549b2370168"), alt: "Nyvor Velvet bottle", isPrimary: true, sortOrder: 0 },
    ],
    mrp: 4590,
    discountType: "none",
    discountValue: 0,
    isFeatured: false,
    isBestSeller: true,
    isActive: true,
    stockStatus: "in_stock",
    createdAt: "2026-04-04T00:00:00.000Z",
  },
  {
    id: "prod-cedar",
    name: "Nyvor Cedar",
    slug: "nyvor-cedar",
    shortDescription: "Dry woods, cool air, quiet strength.",
    description:
      "Demo product. A men's woody placeholder. Availability shown here is sample data.",
    categoryId: "cat-men",
    gender: "men",
    fragranceFamily: "Woody",
    topNotes: "Juniper",
    middleNotes: "Cedar, cypress",
    baseNotes: "Moss",
    sizes: [{ label: "50 ml", mrp: 3290 }],
    images: [
      { url: img("photo-1595425970377-c9703cf48b6d"), alt: "Nyvor Cedar bottle", isPrimary: true, sortOrder: 0 },
    ],
    mrp: 3290,
    discountType: "percentage",
    discountValue: 8,
    isFeatured: false,
    isBestSeller: false,
    isActive: true,
    stockStatus: "out_of_stock",
    createdAt: "2026-04-16T00:00:00.000Z",
  },
  {
    id: "prod-light",
    name: "Nyvor Light",
    slug: "nyvor-light",
    shortDescription: "A bright opening that stays close to skin.",
    description:
      "Demo product. Nyvor Light is a new-arrival placeholder for the homepage and WhatsApp enquiry button.",
    categoryId: "cat-unisex",
    gender: "unisex",
    fragranceFamily: "Citrus musk",
    topNotes: "Lemon, green apple",
    middleNotes: "Freesia",
    baseNotes: "White musk",
    sizes: [
      { label: "30 ml", mrp: 1990 },
      { label: "50 ml", mrp: 2890 },
    ],
    images: [
      { url: img("photo-1519669556878-63bdad8a1a49"), alt: "Nyvor Light bottle", isPrimary: true, sortOrder: 0 },
    ],
    mrp: 2890,
    discountType: "fixed",
    discountValue: 290,
    isFeatured: true,
    isBestSeller: false,
    isActive: true,
    stockStatus: "in_stock",
    createdAt: "2026-05-08T00:00:00.000Z",
  },
];

export const DEMO_PRODUCTS = products.map((product) => ({
  ...product,
  sellingPrice: computeSellingPrice(product),
  isDemo: true,
  updatedAt: product.createdAt,
}));

export const DEMO_BANNERS = [
  {
    id: "banner-1",
    heading: "Fragrance, worn lightly",
    subtitle: "A calm unisex collection for everyday wear. Demo catalogue until the owner supplies the real lineup.",
    ctaLabel: "Shop the collection",
    ctaHref: "/products",
    desktopImage: {
      url: img("photo-1615634260167-c8cdede054de"),
      alt: "Nyvor hero perfume still life",
    },
    mobileImage: {
      url: img("photo-1541643600914-78b084683601"),
      alt: "Nyvor hero perfume bottle",
    },
    sortOrder: 0,
    isActive: true,
  },
];

export const DEMO_SETTINGS = {
  id: "settings-demo",
  brandName: "Nyvor",
  tagline: "Unisex fragrance, made to linger.",
  logoTagline: "Unisex perfume",
  logoUrl: "",
  whatsappPhone: process.env.WHATSAPP_PHONE_NUMBER || "",
  defaultWhatsappMessage:
    "Hello! I would like to know more about Nyvor perfumes.",
  contactEmail: "",
  contactPhone: "",
  instagramUrl: "",
  facebookUrl: "",
  currency: "INR",
  currencySymbol: "₹",
  seoTitle: "Nyvor · Unisex Perfume Store",
  seoDescription:
    "A mobile-first unisex perfume storefront. Browse demo fragrances and enquire on WhatsApp.",
  seoImage: img("photo-1541643600914-78b084683601"),
  homeEyebrow: "Nyvor collection",
  categoriesTitle: "Categories",
  featuredTitle: "Featured",
  bestSellersTitle: "Best sellers",
  newestTitle: "New arrivals",
  offersTitle: "Active offers",
  homeAboutHeading: "A quieter kind of luxury",
  homeWhatsappHeading: "Ask on WhatsApp",
  homeWhatsappBody:
    "Availability, sizes and orders are confirmed in chat. The website cannot send a WhatsApp message for you.",
  shopHeading: "Shop perfumes",
  shopIntro: "",
  aboutEyebrow: "The house",
  contactHeading: "Talk to Nyvor",
  contactIntro:
    "Use WhatsApp for product questions. Contact details stay empty until they are added in admin settings.",
  footerNote: "",
  aboutContent:
    "Nyvor is a temporary store name for this unisex perfume storefront. The owner will replace the brand, logo, and catalogue. Until then, every product is clearly marked as demo content.\n\nWe do not make claims about ingredients, authenticity, shipping times, or fragrance performance.",
  privacyPolicy:
    "This demo store does not collect customer accounts. If you send a WhatsApp message, that conversation happens on WhatsApp, not on this website. Final privacy wording will be supplied by the store owner.",
  shippingPolicy:
    "Shipping terms have not been supplied yet. Please confirm delivery options on WhatsApp before placing an order. This page does not promise delivery times or coverage.",
  returnPolicy:
    "Return and exchange terms have not been supplied yet. Ask the store on WhatsApp for the current policy. This page does not promise refunds or replacements.",
};

export function getDemoProductBySlug(slug) {
  return DEMO_PRODUCTS.find((product) => product.slug === slug) || null;
}

export function filterDemoProducts(query = {}) {
  let items = [...DEMO_PRODUCTS];

  if (query.q) {
    const needle = query.q.toLowerCase();
    items = items.filter((item) => item.name.toLowerCase().includes(needle));
  }

  if (query.category) {
    const category = DEMO_CATEGORIES.find((item) => item.slug === query.category);
    items = items.filter((item) => item.categoryId === category?.id);
  }

  if (query.gender) {
    items = items.filter((item) => item.gender === query.gender);
  }

  if (query.availability) {
    items = items.filter((item) => item.stockStatus === query.availability);
  }

  if (query.featured === "true") {
    items = items.filter((item) => item.isFeatured);
  }

  if (query.bestSeller === "true") {
    items = items.filter((item) => item.isBestSeller);
  }

  items = items.map((item) => ({
    ...item,
    sellingPrice: computeSellingPrice(item),
  }));

  if (query.minPrice != null) {
    items = items.filter((item) => item.sellingPrice >= Number(query.minPrice));
  }

  if (query.maxPrice != null) {
    items = items.filter((item) => item.sellingPrice <= Number(query.maxPrice));
  }

  if (query.sort === "price-asc") {
    items.sort((a, b) => a.sellingPrice - b.sellingPrice);
  } else if (query.sort === "price-desc") {
    items.sort((a, b) => b.sellingPrice - a.sellingPrice);
  } else {
    items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const page = query.page || 1;
  const limit = query.limit || 12;
  const start = (page - 1) * limit;
  const paged = items.slice(start, start + limit);

  return {
    items: paged,
    total: items.length,
    page,
    limit,
    source: "demo",
  };
}
