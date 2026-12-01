import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { jsonError } from "@/lib/api";
import { computeSellingPrice } from "@/lib/pricing";
import { connectToDatabase, isMongoConfigured } from "@/lib/mongodb";
import { serializeDoc, serializeDocs } from "@/lib/serialize";
import { slugify } from "@/lib/slug";
import { Banner } from "@/models/Banner";
import { Category } from "@/models/Category";
import { EnquiryEvent } from "@/models/EnquiryEvent";
import { Product } from "@/models/Product";
import { StoreSettings } from "@/models/StoreSettings";
import { DEMO_SETTINGS } from "@/lib/demo-data";

function touchStore() {
  revalidatePath("/", "layout");
  revalidatePath("/admin", "layout");
}

export async function requireMongo() {
  if (!isMongoConfigured()) {
    return jsonError(
      "MongoDB is not configured. Add MONGODB_URI to .env.local to use the admin panel.",
      503,
    );
  }

  try {
    await connectToDatabase();
    return null;
  } catch (error) {
    return jsonError(error.message, 503);
  }
}

async function uniqueSlug(Model, base, excludeId) {
  let slug = slugify(base) || `item-${Date.now()}`;
  let n = 1;
  const query = { slug };

  while (true) {
    if (excludeId) {
      query._id = { $ne: excludeId };
    }
    const exists = await Model.findOne(query).lean();
    if (!exists) {
      return slug;
    }
    n += 1;
    slug = `${slugify(base)}-${n}`;
    query.slug = slug;
  }
}

export function productPayload(input, slug) {
  return {
    ...input,
    slug,
    sellingPrice: computeSellingPrice(input),
  };
}

export async function listAdminProducts() {
  const items = await Product.find().sort({ createdAt: -1 }).lean();
  return serializeDocs(items);
}

export async function createAdminProduct(input) {
  const slug = await uniqueSlug(Product, input.slug || input.name);
  const doc = await Product.create(productPayload(input, slug));
  touchStore();
  return serializeDoc(doc);
}

export async function getAdminProduct(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return serializeDoc(await Product.findById(id).lean());
}

export async function updateAdminProduct(id, input) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  const slug = await uniqueSlug(Product, input.slug || input.name, id);
  const doc = await Product.findByIdAndUpdate(
    id,
    productPayload(input, slug),
    { new: true, runValidators: true },
  ).lean();
  touchStore();
  return serializeDoc(doc);
}

export async function deleteAdminProduct(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  const deleted = serializeDoc(await Product.findByIdAndDelete(id).lean());
  if (deleted) touchStore();
  return deleted;
}

export async function listAdminCategories() {
  return serializeDocs(await Category.find().sort({ name: 1 }).lean());
}

export async function createAdminCategory(input) {
  const slug = await uniqueSlug(Category, input.slug || input.name);
  const doc = serializeDoc(await Category.create({ ...input, slug }));
  touchStore();
  return doc;
}

export async function updateAdminCategory(id, input) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  const slug = await uniqueSlug(Category, input.slug || input.name, id);
  const doc = serializeDoc(
    await Category.findByIdAndUpdate(id, { ...input, slug }, { new: true, runValidators: true }).lean(),
  );
  if (doc) touchStore();
  return doc;
}

export async function deleteAdminCategory(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const inUse = await Product.countDocuments({ categoryId: id });
  if (inUse > 0) {
    throw new Error(
      "This category is still assigned to products. Reassign those products first.",
    );
  }

  const deleted = serializeDoc(await Category.findByIdAndDelete(id).lean());
  if (deleted) touchStore();
  return deleted;
}

export async function listAdminBanners() {
  return serializeDocs(await Banner.find().sort({ sortOrder: 1 }).lean());
}

export async function createAdminBanner(input) {
  const doc = serializeDoc(await Banner.create(input));
  touchStore();
  return doc;
}

export async function updateAdminBanner(id, input) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  const doc = serializeDoc(
    await Banner.findByIdAndUpdate(id, input, { new: true, runValidators: true }).lean(),
  );
  if (doc) touchStore();
  return doc;
}

export async function deleteAdminBanner(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  const deleted = serializeDoc(await Banner.findByIdAndDelete(id).lean());
  if (deleted) touchStore();
  return deleted;
}

export async function getAdminSettings() {
  let doc = await StoreSettings.findOne();
  if (!doc) {
    doc = await StoreSettings.create(DEMO_SETTINGS);
  }
  return serializeDoc(doc);
}

export async function updateAdminSettings(input) {
  let doc = await StoreSettings.findOne();
  if (!doc) {
    doc = await StoreSettings.create(input);
  } else {
    doc = await StoreSettings.findByIdAndUpdate(doc._id, input, {
      new: true,
      runValidators: true,
    });
  }
  touchStore();
  return serializeDoc(doc);
}

export async function getDashboardStats() {
  const [
    totalProducts,
    activeProducts,
    inactiveProducts,
    outOfStock,
    categories,
    activeOffers,
    enquiryClicks,
  ] = await Promise.all([
    Product.countDocuments(),
    Product.countDocuments({ isActive: true }),
    Product.countDocuments({ isActive: false }),
    Product.countDocuments({ stockStatus: "out_of_stock" }),
    Category.countDocuments(),
    Product.countDocuments({
      isActive: true,
      discountType: { $ne: "none" },
      discountValue: { $gt: 0 },
    }),
    EnquiryEvent.countDocuments(),
  ]);

  return {
    totalProducts,
    activeProducts,
    inactiveProducts,
    outOfStock,
    categories,
    activeOffers,
    enquiryClicks,
  };
}

export async function listAdminEnquiries({ page = 1, limit = 20 } = {}) {
  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    EnquiryEvent.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    EnquiryEvent.countDocuments(),
  ]);
  return { items: serializeDocs(items), total, page, limit };
}

export async function recordEnquiry({ productId, source }) {
  if (!isMongoConfigured()) {
    return { recorded: false };
  }

  try {
    await connectToDatabase();
    await EnquiryEvent.create({ productId: productId || "", source: source || "buy_now" });
    return { recorded: true };
  } catch {
    return { recorded: false };
  }
}
