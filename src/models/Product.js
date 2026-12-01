import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    url: String,
    publicId: String,
    alt: String,
    isPrimary: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
  },
  { _id: false },
);

const sizeSchema = new mongoose.Schema(
  {
    label: String,
    mrp: Number,
    sku: String,
  },
  { _id: false },
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, default: "" },
    description: { type: String, default: "" },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    gender: { type: String, enum: ["men", "women", "unisex"], default: "unisex" },
    fragranceFamily: { type: String, default: "" },
    topNotes: { type: String, default: "" },
    middleNotes: { type: String, default: "" },
    baseNotes: { type: String, default: "" },
    sizes: { type: [sizeSchema], default: [] },
    images: { type: [imageSchema], default: [] },
    mrp: { type: Number, required: true, min: 0 },
    sellingPrice: { type: Number, required: true, min: 0 },
    discountType: {
      type: String,
      enum: ["none", "percentage", "fixed"],
      default: "none",
    },
    discountValue: { type: Number, default: 0, min: 0 },
    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    stockStatus: {
      type: String,
      enum: ["in_stock", "out_of_stock", "limited"],
      default: "in_stock",
    },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true },
);

productSchema.index({ name: "text", shortDescription: "text" });
productSchema.index({ isActive: 1, isFeatured: 1, isBestSeller: 1 });
productSchema.index({ categoryId: 1, isActive: 1 });
productSchema.index({ sellingPrice: 1 });

export const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);
