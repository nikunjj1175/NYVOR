import { z } from "zod";

const nonNegative = z.coerce.number().min(0);
const slug = z
  .string()
  .trim()
  .min(2)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(128),
});

export const imageSchema = z.object({
  url: z.string().trim().url(),
  publicId: z.string().trim().optional().or(z.literal("")),
  alt: z.string().trim().max(160).optional().or(z.literal("")),
  isPrimary: z.boolean().optional(),
  sortOrder: z.coerce.number().int().min(0).optional(),
});

export const sizeSchema = z.object({
  label: z.string().trim().min(1).max(40),
  mrp: nonNegative,
  sku: z.string().trim().max(60).optional().or(z.literal("")),
});

export const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: slug.optional(),
  shortDescription: z.string().trim().max(280).optional().or(z.literal("")),
  description: z.string().trim().max(8000).optional().or(z.literal("")),
  categoryId: z.string().trim().min(1),
  gender: z.enum(["men", "women", "unisex"]).default("unisex"),
  fragranceFamily: z.string().trim().max(80).optional().or(z.literal("")),
  topNotes: z.string().trim().max(240).optional().or(z.literal("")),
  middleNotes: z.string().trim().max(240).optional().or(z.literal("")),
  baseNotes: z.string().trim().max(240).optional().or(z.literal("")),
  sizes: z.array(sizeSchema).default([]),
  images: z.array(imageSchema).default([]),
  mrp: nonNegative,
  discountType: z.enum(["none", "percentage", "fixed"]).default("none"),
  discountValue: nonNegative.default(0),
  isFeatured: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isActive: z.boolean().default(true),
  stockStatus: z.enum(["in_stock", "out_of_stock", "limited"]).default("in_stock"),
});

export const productQuerySchema = z.object({
  q: z.string().trim().optional().or(z.literal("")),
  category: z.string().trim().optional().or(z.literal("")),
  gender: z.enum(["men", "women", "unisex", ""]).optional(),
  availability: z.enum(["in_stock", "out_of_stock", "limited", ""]).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  sort: z.enum(["newest", "price-asc", "price-desc"]).default("newest"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(48).default(12),
  featured: z.enum(["true", "false", ""]).optional(),
  bestSeller: z.enum(["true", "false", ""]).optional(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: slug.optional(),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  image: imageSchema.optional().nullable(),
  isActive: z.boolean().default(true),
});

export const bannerSchema = z.object({
  heading: z.string().trim().min(2).max(120),
  subtitle: z.string().trim().max(240).optional().or(z.literal("")),
  ctaLabel: z.string().trim().max(40).optional().or(z.literal("")),
  ctaHref: z.string().trim().max(240).optional().or(z.literal("")),
  desktopImage: imageSchema,
  mobileImage: imageSchema.optional(),
  sortOrder: z.coerce.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

const copy = (max = 240) => z.string().trim().max(max).optional().or(z.literal(""));

export const settingsSchema = z.object({
  brandName: z.string().trim().min(2).max(80),
  tagline: copy(160),
  logoTagline: copy(80),
  logoUrl: z.string().trim().url().optional().or(z.literal("")),
  whatsappPhone: z.string().trim().max(20).optional().or(z.literal("")),
  defaultWhatsappMessage: z.string().trim().max(500).optional().or(z.literal("")),
  contactEmail: z.string().trim().email().optional().or(z.literal("")),
  contactPhone: z.string().trim().max(20).optional().or(z.literal("")),
  instagramUrl: z.string().trim().url().optional().or(z.literal("")),
  facebookUrl: z.string().trim().url().optional().or(z.literal("")),
  currency: z.string().trim().min(1).max(8).default("INR"),
  currencySymbol: z.string().trim().min(1).max(4).default("₹"),
  seoTitle: copy(80),
  seoDescription: copy(200),
  seoImage: z.string().trim().url().optional().or(z.literal("")),
  homeEyebrow: copy(80),
  categoriesTitle: copy(80),
  featuredTitle: copy(80),
  bestSellersTitle: copy(80),
  newestTitle: copy(80),
  offersTitle: copy(80),
  homeAboutHeading: copy(120),
  homeWhatsappHeading: copy(120),
  homeWhatsappBody: copy(800),
  shopHeading: copy(80),
  shopIntro: copy(400),
  aboutEyebrow: copy(80),
  aboutContent: z.string().trim().max(12000).optional().or(z.literal("")),
  contactHeading: copy(80),
  contactIntro: copy(800),
  footerNote: copy(400),
  privacyPolicy: z.string().trim().max(12000).optional().or(z.literal("")),
  shippingPolicy: z.string().trim().max(12000).optional().or(z.literal("")),
  returnPolicy: z.string().trim().max(12000).optional().or(z.literal("")),
});

export const enquirySchema = z.object({
  productId: z.string().trim().min(1).optional(),
  source: z.string().trim().max(40).optional(),
});

export { getEnvStatus, getMongoEnv, getPublicEnv, getServerEnv } from "@/lib/env";
