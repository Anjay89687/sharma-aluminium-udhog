import mongoose, { Schema, type Document, type Model } from "mongoose";
import type { QuotationStatus } from "@/lib/validators";

export interface IQuotationLineItem {
  description: string;
  dimensions: string;
  quantity: number;
  unitPrice: number;
}

export interface IQuotationHistoryEntry {
  status: string;
  note: string;
  updatedBy: string;
  updatedAt: Date;
}

export interface IQuotation extends Document {
  reference: string;
  fullName: string;
  phone: string;
  email: string;
  projectLocation: string;
  serviceCategory: string;
  productName: string;
  productId?: mongoose.Types.ObjectId;
  width?: number;
  height?: number;
  quantity: number;
  unit: "ft" | "in" | "m" | "cm" | "mm";
  description: string;
  referenceImageUrl: string;
  referenceImagePublicId: string;
  preferredContact: "Phone" | "WhatsApp" | "Email";
  status: QuotationStatus;
  internalNotes: string;
  estimatedUnitPrice: number;
  estimatedTotal: number;
  lineItems: IQuotationLineItem[];
  terms: string;
  history: IQuotationHistoryEntry[];
  createdAt: Date;
  updatedAt: Date;
}

const LineItemSchema = new Schema<IQuotationLineItem>(
  {
    description: { type: String, required: true, trim: true },
    dimensions: { type: String, default: "", trim: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const HistorySchema = new Schema<IQuotationHistoryEntry>(
  {
    status: { type: String, required: true },
    note: { type: String, default: "" },
    updatedBy: { type: String, required: true },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const QuotationSchema = new Schema<IQuotation>(
  {
    reference: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, default: "", trim: true, lowercase: true },
    projectLocation: { type: String, required: true, trim: true, maxlength: 200 },
    serviceCategory: { type: String, required: true, trim: true, index: true },
    productName: { type: String, default: "", trim: true },
    productId: { type: Schema.Types.ObjectId, ref: "Product" },
    width: { type: Number },
    height: { type: Number },
    quantity: { type: Number, required: true, min: 1, default: 1 },
    unit: { type: String, enum: ["ft", "in", "m", "cm", "mm"], default: "ft" },
    description: { type: String, default: "", trim: true, maxlength: 3000 },
    referenceImageUrl: { type: String, default: "", trim: true },
    referenceImagePublicId: { type: String, default: "", trim: true },
    preferredContact: { type: String, enum: ["Phone", "WhatsApp", "Email"], default: "WhatsApp" },
    status: {
      type: String,
      enum: [
        "New",
        "Under Review",
        "Site Measurement Required",
        "Quotation Prepared",
        "Sent to Customer",
        "Approved",
        "Rejected",
        "Completed",
      ],
      default: "New",
      index: true,
    },
    internalNotes: { type: String, default: "", trim: true, maxlength: 4000 },
    estimatedUnitPrice: { type: Number, default: 0, min: 0 },
    estimatedTotal: { type: Number, default: 0, min: 0 },
    lineItems: { type: [LineItemSchema], default: [] },
    terms: { type: String, default: "", trim: true, maxlength: 2500 },
    history: { type: [HistorySchema], default: [] },
  },
  { timestamps: true }
);

export const Quotation: Model<IQuotation> =
  mongoose.models.Quotation || mongoose.model<IQuotation>("Quotation", QuotationSchema);
