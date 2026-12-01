/**
 * Seeds the database with:
 *   - 1 StoreSettings document
 *   - 3 Categories  (Unisex, Women, Men)
 *   - 1 Banner      (homepage hero)
 *   - 1 Product     (Nyvor Ember – Unisex)
 *
 * Safe to re-run: existing documents are skipped (upserted by slug/unique key).
 *
 * Usage:
 *   node scripts/seed-store.mjs
 */

import { createRequire } from "module";
import path from "path";
import { fileURLToPath } from "url";
import { readFileSync } from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

// ── Load .env ────────────────────────────────────────────────────────────────
const dotenvPath = path.resolve(__dirname, "../.env");
try {
  const lines = readFileSync(dotenvPath, "utf8").split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (key && !(key in process.env)) process.env[key] = value;
  }
} catch { /* shell env only */ }

const MONGODB_URI = process.env.MONGODB_URI?.trim();
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME?.trim() || "perfume_store";

if (!MONGODB_URI) {
  console.error("[seed-store] MONGODB_URI is not set in .env");
  process.exit(1);
}

// ── Mongoose ─────────────────────────────────────────────────────────────────
const mongoose = require(path.resolve(__dirname, "../node_modules/mongoose"));

// ── Inline schemas (no Next.js imports needed) ───────────────────────────────
const imageSchema = new mongoose.Schema(
  { url: String, publicId: String, alt: String, isPrimary: { type: Boolean, default: false }, sortOrder: { type: Number, default: 0 } },
  { _id: false },
);

const Category = mongoose.models.Category || mongoose.model("Category", new mongoose.Schema(
  { name: { type: String, required: true }, slug: { type: String, required: true, unique: true, lowercase: true }, description: String, image: new mongoose.Schema({ url: String, publicId: String, alt: String }, { _id: false }), isActive: { type: Boolean, default: true } },
  { timestamps: true },
));

const Banner = mongoose.models.Banner || mongoose.model("Banner", new mongoose.Schema(
  { heading: { type: String, required: true }, subtitle: String, ctaLabel: String, ctaHref: String, desktopImage: new mongoose.Schema({ url: String, publicId: String, alt: String }, { _id: false }), mobileImage: new mongoose.Schema({ url: String, publicId: String, alt: String }, { _id: false }), sortOrder: { type: Number, default: 0 }, isActive: { type: Boolean, default: true } },
  { timestamps: true },
));

const sizeSchema = new mongoose.Schema({ label: String, mrp: Number, sku: String }, { _id: false });

const Product = mongoose.models.Product || mongoose.model("Product", new mongoose.Schema(
  {
    name: { type: String, required: true }, slug: { type: String, required: true, unique: true, lowercase: true },
    shortDescription: String, description: String,
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    gender: { type: String, enum: ["men", "women", "unisex"], default: "unisex" },
    fragranceFamily: String, topNotes: String, middleNotes: String, baseNotes: String,
    sizes: [sizeSchema], images: [imageSchema],
    mrp: { type: Number, required: true, min: 0 },
    sellingPrice: { type: Number, required: true, min: 0 },
    discountType: { type: String, enum: ["none", "percentage", "fixed"], default: "none" },
    discountValue: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false }, isBestSeller: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    stockStatus: { type: String, enum: ["in_stock", "out_of_stock", "limited"], default: "in_stock" },
  },
  { timestamps: true },
));

const StoreSettings = mongoose.models.StoreSettings || mongoose.model("StoreSettings", new mongoose.Schema(
  {
    brandName: String, tagline: String, logoTagline: String, logoUrl: String,
    whatsappPhone: String, defaultWhatsappMessage: String,
    contactEmail: String, contactPhone: String,
    instagramUrl: String, facebookUrl: String,
    currency: String, currencySymbol: String,
    seoTitle: String, seoDescription: String, seoImage: String,
    homeEyebrow: String, categoriesTitle: String, featuredTitle: String,
    bestSellersTitle: String, newestTitle: String, offersTitle: String,
    homeAboutHeading: String, homeWhatsappHeading: String, homeWhatsappBody: String,
    shopHeading: String, shopIntro: String,
    aboutEyebrow: String, aboutContent: String,
    contactHeading: String, contactIntro: String, footerNote: String,
    privacyPolicy: String, shippingPolicy: String, returnPolicy: String,
  },
  { timestamps: true },
));

// ── Connect ───────────────────────────────────────────────────────────────────
console.log("\n[seed-store] Connecting to MongoDB…");
await mongoose.connect(MONGODB_URI, { dbName: MONGODB_DB_NAME, bufferCommands: false });
console.log("[seed-store] Connected to:", MONGODB_DB_NAME);

// ── 1. Store Settings ─────────────────────────────────────────────────────────
const existingSettings = await StoreSettings.findOne();
if (!existingSettings) {
  await StoreSettings.create({
    brandName: "Nyvor",
    tagline: "Unisex fragrance, made to linger.",
    logoTagline: "Unisex perfume",
    logoUrl: "",
    whatsappPhone: process.env.WHATSAPP_PHONE_NUMBER?.replace(/\D/g, "") || "",
    defaultWhatsappMessage: "Hello! I would like to know more about Nyvor perfumes.",
    contactEmail: "",
    contactPhone: "",
    instagramUrl: "",
    facebookUrl: "",
    currency: "INR",
    currencySymbol: "₹",
    seoTitle: "Nyvor · Unisex Perfume Store",
    seoDescription: "Browse Nyvor unisex fragrances and enquire on WhatsApp.",
    seoImage: "",
    homeEyebrow: "Nyvor collection",
    categoriesTitle: "Categories",
    featuredTitle: "Featured",
    bestSellersTitle: "Best sellers",
    newestTitle: "New arrivals",
    offersTitle: "Active offers",
    homeAboutHeading: "A quieter kind of luxury",
    homeWhatsappHeading: "Ask on WhatsApp",
    homeWhatsappBody: "Availability, sizes and orders are confirmed in chat.",
    shopHeading: "Shop perfumes",
    shopIntro: "",
    aboutEyebrow: "The house",
    aboutContent:
      "Nyvor is a unisex perfume house that believes fragrance should be worn lightly and lived in freely.\n\nEvery bottle is composed to work on any skin, any mood, any day.",
    contactHeading: "Talk to Nyvor",
    contactIntro: "Use WhatsApp for product questions.",
    footerNote: "Unisex fragrance, made to linger.",
    privacyPolicy:
      "We do not collect customer accounts or payment details on this website. Enquiries happen on WhatsApp.",
    shippingPolicy:
      "Shipping terms are confirmed on WhatsApp before each order. Please ask us for current delivery coverage and timelines.",
    returnPolicy:
      "Returns and exchanges are handled case-by-case. Contact us on WhatsApp within 48 hours of receiving your order.",
  });
  console.log("[seed-store] ✓ StoreSettings created");
} else {
  console.log("[seed-store] – StoreSettings already exists, skipped");
}

// ── 2. Categories ─────────────────────────────────────────────────────────────
const categoryData = [
  {
    name: "Unisex",
    slug: "unisex",
    description: "Fragrances composed to wear beyond gender.",
    isActive: true,
    image: {
      url: "https://images.unsplash.com/photo-1594035913389-7e3c1ba0c0c0?auto=format&fit=crop&w=800&q=80",
      alt: "Unisex perfume bottles",
    },
  },
  {
    name: "Women",
    slug: "women",
    description: "Floral, soft, and luminous compositions.",
    isActive: true,
    image: {
      url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
      alt: "Women's perfume",
    },
  },
  {
    name: "Men",
    slug: "men",
    description: "Wood, spice, and clean citrus structures.",
    isActive: true,
    image: {
      url: "https://images.unsplash.com/photo-1523293182086-7651a12378bb?auto=format&fit=crop&w=800&q=80",
      alt: "Men's perfume",
    },
  },
];

const categoryIds = {};
for (const cat of categoryData) {
  const existing = await Category.findOne({ slug: cat.slug });
  if (existing) {
    categoryIds[cat.slug] = existing._id;
    console.log(`[seed-store] – Category "${cat.name}" already exists, skipped`);
  } else {
    const doc = await Category.create(cat);
    categoryIds[cat.slug] = doc._id;
    console.log(`[seed-store] ✓ Category "${cat.name}" created`);
  }
}

// ── 3. Banner ─────────────────────────────────────────────────────────────────
const existingBanner = await Banner.findOne({ heading: "Fragrance, worn lightly" });
if (!existingBanner) {
  await Banner.create({
    heading: "Fragrance, worn lightly",
    subtitle: "A calm unisex collection for everyday wear.",
    ctaLabel: "Shop the collection",
    ctaHref: "/products",
    desktopImage: {
      url: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1600&q=80",
      alt: "Nyvor hero — perfume still life",
    },
    mobileImage: {
      url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
      alt: "Nyvor hero — perfume bottle",
    },
    sortOrder: 0,
    isActive: true,
  });
  console.log("[seed-store] ✓ Banner created");
} else {
  console.log("[seed-store] – Banner already exists, skipped");
}

// ── 4. Product ────────────────────────────────────────────────────────────────
const mrp = 3890;
const discountType = "percentage";
const discountValue = 10;
const sellingPrice = Math.round(mrp - (mrp * discountValue) / 100);

const existingProduct = await Product.findOne({ slug: "nyvor-ember" });
if (!existingProduct) {
  await Product.create({
    name: "Nyvor Ember",
    slug: "nyvor-ember",
    shortDescription: "Warm woods and a quiet spark of spice.",
    description:
      "Nyvor Ember is a unisex woody-amber fragrance built around Atlas cedar, Omani amber and a sharp crack of black pepper. It opens with bergamot and a whisper of smoke, settles into warm cedar and incense, and dries down to a soft skin-musk that lasts through the day.",
    categoryId: categoryIds["unisex"],
    gender: "unisex",
    fragranceFamily: "Woody Amber",
    topNotes: "Black pepper, Bergamot",
    middleNotes: "Atlas cedar, Incense",
    baseNotes: "Omani amber, Musk",
    sizes: [
      { label: "30 ml", mrp: 2490, sku: "NYV-EMB-30" },
      { label: "50 ml", mrp: 3890, sku: "NYV-EMB-50" },
      { label: "100 ml", mrp: 6490, sku: "NYV-EMB-100" },
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=80",
        publicId: "",
        alt: "Nyvor Ember — bottle",
        isPrimary: true,
        sortOrder: 0,
      },
      {
        url: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=80",
        publicId: "",
        alt: "Nyvor Ember — detail",
        isPrimary: false,
        sortOrder: 1,
      },
    ],
    mrp,
    sellingPrice,
    discountType,
    discountValue,
    isFeatured: true,
    isBestSeller: true,
    isActive: true,
    stockStatus: "in_stock",
  });
  console.log("[seed-store] ✓ Product 'Nyvor Ember' created");
} else {
  console.log("[seed-store] – Product 'Nyvor Ember' already exists, skipped");
}

// ── Done ──────────────────────────────────────────────────────────────────────
await mongoose.disconnect();
console.log("\n[seed-store] All done. Visit /admin/dashboard to verify.\n");
process.exit(0);
