import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IInquiry extends Document {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: "New" | "Read" | "Replied" | "Archived";
  internalNotes: string;
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, default: "", trim: true, lowercase: true },
    subject: { type: String, required: true, trim: true, maxlength: 180 },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    status: {
      type: String,
      enum: ["New", "Read", "Replied", "Archived"],
      default: "New",
      index: true,
    },
    internalNotes: { type: String, default: "", trim: true, maxlength: 2000 },
  },
  { timestamps: true }
);

export const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);
