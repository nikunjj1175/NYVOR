import { connection } from "next/server";
import { computeSellingPrice, getDisplayPricing } from "@/lib/pricing";
import {
  DEMO_BANNERS,
  DEMO_CATEGORIES,
  DEMO_PRODUCTS,
  DEMO_SETTINGS,
  filterDemoProducts,
  getDemoProductBySlug,
} from "@/lib/demo-data";
import { tryConnectToDatabase } from "@/lib/mongodb";
import { serializeDoc, serializeDocs } from "@/lib/serialize";
import { Banner } from "@/models/Banner";
import { Category } from "@/models/Category";
import { Product } from "@/models/Product";
import { StoreSettings } from "@/models/StoreSettings";

function withPricing(product) {
  if (!product) {
    return null;
  }

  const sellingPrice = computeSellingPrice(product);
  return {
    ...product,
    sellingPrice,
    pricing: getDisplayPricing({ ...product, sellingPrice }),
  };
}

async function useMongoCatalog() {
  return Boolean(await tryConnectToDatabase());
}

export async function getPublicSettings() {
  await connection();
  const conn = await tryConnectToDatabase();

  if (conn) {
    const doc = await StoreSettings.findOne().lean();
    if (doc) {
      const settings = serializeDoc(doc);
      if (!settings.whatsappPhone && process.env.WHATSAPP_PHONE_NUMBER) {
        settings.whatsappPhone = process.env.WHATSAPP_PHONE_NUMBER;
      }
      return { ...DEMO_SETTINGS, ...settings, source: "mongo" };
    }
  }

  return {
    ...DEMO_SETTINGS,
    whatsappPhone:
      DEMO_SETTINGS.whatsappPhone || process.env.WHATSAPP_PHONE_NUMBER || "",
    source: "demo",
  };
}

export function toPublicSettings(settings) {
  return {
    brandName: settings.brandName,
    tagline: settings.tagline,
    logoTagline: settings.logoTagline,
    logoUrl: settings.logoUrl,
    whatsappPhone: settings.whatsappPhone,
    defaultWhatsappMessage: settings.defaultWhatsappMessage,
    contactEmail: settings.contactEmail,
    contactPhone: settings.contactPhone,
    instagramUrl: settings.instagramUrl,
    facebookUrl: settings.facebookUrl,
    currency: settings.currency,
    currencySymbol: settings.currencySymbol,
    seoTitle: settings.seoTitle,
    seoDescription: settings.seoDescription,
    seoImage: settings.seoImage,
    homeEyebrow: settings.homeEyebrow,
    categoriesTitle: settings.categoriesTitle,
    featuredTitle: settings.featuredTitle,
    bestSellersTitle: settings.bestSellersTitle,
    newestTitle: settings.newestTitle,
    offersTitle: settings.offersTitle,
    homeAboutHeading: settings.homeAboutHeading,
    homeWhatsappHeading: settings.homeWhatsappHeading,
    homeWhatsappBody: settings.homeWhatsappBody,
    shopHeading: settings.shopHeading,
    shopIntro: settings.shopIntro,
    aboutEyebrow: settings.aboutEyebrow,
    aboutContent: settings.aboutContent,
    contactHeading: settings.contactHeading,
    contactIntro: settings.contactIntro,
    footerNote: settings.footerNote,
    privacyPolicy: settings.privacyPolicy,
    shippingPolicy: settings.shippingPolicy,
    returnPolicy: settings.returnPolicy,
    source: settings.source,
  };
}

export async function listPublicCategories() {
  await connection();
  const mongo = await useMongoCatalog();

  if (mongo) {
    const items = await Category.find({ isActive: true }).sort({ name: 1 }).lean();
    return { items: serializeDocs(items), source: "mongo" };
  }

  return { items: DEMO_CATEGORIES.filter((item) => item.isActive), source: "demo" };
}

export async function listPublicBanners() {
  await connection();
  const mongo = await useMongoCatalog();

  if (mongo) {
    const items = await Banner.find({ isActive: true }).sort({ sortOrder: 1 }).lean();
    return { items: serializeDocs(items), source: "mongo" };
  }

  return { items: DEMO_BANNERS, source: "demo" };
}

export async function listPublicProducts(query = {}) {
  await connection();
  const mongo = await useMongoCatalog();

  if (!mongo) {
    const result = filterDemoProducts(query);
    return {
      ...result,
      items: result.items.map(withPricing),
    };
  }

  const filter = { isActive: true };

  if (query.q) {
    filter.name = { $regex: query.q, $options: "i" };
  }

  if (query.category) {
    const category = await Category.findOne({ slug: query.category, isActive: true }).lean();
    if (category) {
      filter.categoryId = category._id;
    } else {
      return { items: [], total: 0, page: query.page || 1, limit: query.limit || 12, source: "mongo" };
    }
  }

  if (query.gender) {
    filter.gender = query.gender;
  }

  if (query.availability) {
    filter.stockStatus = query.availability;
  }

  if (query.featured === "true") {
    filter.isFeatured = true;
  }

  if (query.bestSeller === "true") {
    filter.isBestSeller = true;
  }

  if (query.minPrice != null || query.maxPrice != null) {
    filter.sellingPrice = {};
    if (query.minPrice != null) {
      filter.sellingPrice.$gte = Number(query.minPrice);
    }
    if (query.maxPrice != null) {
      filter.sellingPrice.$lte = Number(query.maxPrice);
    }
  }

  let sort = { createdAt: -1 };
  if (query.sort === "price-asc") {
    sort = { sellingPrice: 1 };
  }
  if (query.sort === "price-desc") {
    sort = { sellingPrice: -1 };
  }

  const page = query.page || 1;
  const limit = query.limit || 12;
  const [items, total] = await Promise.all([
    Product.find(filter)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);

  return {
    items: serializeDocs(items).map(withPricing),
    total,
    page,
    limit,
    source: "mongo",
  };
}

export async function getPublicProduct(slug) {
  await connection();
  const mongo = await useMongoCatalog();

  if (!mongo) {
    const product = getDemoProductBySlug(slug);
    if (!product || !product.isActive) {
      return null;
    }

    const related = DEMO_PRODUCTS.filter(
      (item) => item.slug !== slug && item.categoryId === product.categoryId && item.isActive,
    )
      .slice(0, 4)
      .map(withPricing);

    return { product: withPricing(product), related, source: "demo" };
  }

  const doc = await Product.findOne({ slug, isActive: true }).lean();
  if (!doc) {
    return null;
  }

  const related = await Product.find({
    _id: { $ne: doc._id },
    categoryId: doc.categoryId,
    isActive: true,
  })
    .limit(4)
    .lean();

  return {
    product: withPricing(serializeDoc(doc)),
    related: serializeDocs(related).map(withPricing),
    source: "mongo",
  };
}

export async function getHomeData() {
  const [settings, banners, categories, featured, bestSellers, newest, offers] =
    await Promise.all([
      getPublicSettings(),
      listPublicBanners(),
      listPublicCategories(),
      listPublicProducts({ featured: "true", limit: 8, sort: "newest" }),
      listPublicProducts({ bestSeller: "true", limit: 8, sort: "newest" }),
      listPublicProducts({ limit: 8, sort: "newest" }),
      listPublicProducts({ limit: 24, sort: "newest" }),
    ]);

  return {
    settings: toPublicSettings(settings),
    banners: banners.items,
    categories: categories.items,
    featured: featured.items,
    bestSellers: bestSellers.items,
    newest: newest.items,
    offers: offers.items.filter((item) => item.pricing?.hasDiscount).slice(0, 8),
    source: featured.source,
  };
}
