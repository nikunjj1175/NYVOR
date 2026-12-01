import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    brandName: { type: String, default: "Nyvor" },
    tagline: { type: String, default: "Unisex fragrance, made to linger." },
    logoTagline: { type: String, default: "Unisex perfume" },
    logoUrl: { type: String, default: "" },
    whatsappPhone: { type: String, default: "" },
    defaultWhatsappMessage: {
      type: String,
      default: "Hello! I would like to know more about Nyvor perfumes.",
    },
    contactEmail: { type: String, default: "" },
    contactPhone: { type: String, default: "" },
    instagramUrl: { type: String, default: "" },
    facebookUrl: { type: String, default: "" },
    currency: { type: String, default: "INR" },
    currencySymbol: { type: String, default: "₹" },
    seoTitle: { type: String, default: "Nyvor · Unisex Perfume Store" },
    seoDescription: {
      type: String,
      default:
        "A mobile-first unisex perfume storefront. Browse fragrances and enquire on WhatsApp.",
    },
    seoImage: { type: String, default: "" },
    homeEyebrow: { type: String, default: "" },
    categoriesTitle: { type: String, default: "Categories" },
    featuredTitle: { type: String, default: "Featured" },
    bestSellersTitle: { type: String, default: "Best sellers" },
    newestTitle: { type: String, default: "New arrivals" },
    offersTitle: { type: String, default: "Active offers" },
    homeAboutHeading: { type: String, default: "A quieter kind of luxury" },
    homeWhatsappHeading: { type: String, default: "Ask on WhatsApp" },
    homeWhatsappBody: { type: String, default: "" },
    shopHeading: { type: String, default: "Shop perfumes" },
    shopIntro: { type: String, default: "" },
    aboutEyebrow: { type: String, default: "The house" },
    aboutContent: { type: String, default: "" },
    contactHeading: { type: String, default: "" },
    contactIntro: { type: String, default: "" },
    footerNote: { type: String, default: "" },
    privacyPolicy: { type: String, default: "" },
    shippingPolicy: { type: String, default: "" },
    returnPolicy: { type: String, default: "" },
  },
  { timestamps: true },
);

export const StoreSettings =
  mongoose.models.StoreSettings ||
  mongoose.model("StoreSettings", settingsSchema);
