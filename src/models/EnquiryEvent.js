import mongoose from "mongoose";

const enquiryEventSchema = new mongoose.Schema(
  {
    productId: { type: String, default: "" },
    source: { type: String, default: "buy_now" },
  },
  { timestamps: true },
);

enquiryEventSchema.index({ createdAt: -1 });

export const EnquiryEvent =
  mongoose.models.EnquiryEvent ||
  mongoose.model("EnquiryEvent", enquiryEventSchema);
