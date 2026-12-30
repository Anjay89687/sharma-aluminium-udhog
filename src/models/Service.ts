import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IService extends Document {
  name: string;
  nameNe: string;
  slug: string;
  shortDescription: string;
  shortDescriptionNe: string;
  description: string;
  descriptionNe: string;
  image: string;
  features: string[];
  order: number;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    name: { type: String, required: true, trim: true, maxlength: 140 },
    nameNe: { type: String, default: "", trim: true, maxlength: 180 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    shortDescription: { type: String, default: "", trim: true, maxlength: 400 },
    shortDescriptionNe: { type: String, default: "", trim: true, maxlength: 500 },
    description: { type: String, default: "", trim: true, maxlength: 4000 },
    descriptionNe: { type: String, default: "", trim: true, maxlength: 5000 },
    image: { type: String, default: "", trim: true },
    features: { type: [String], default: [] },
    order: { type: Number, default: 0, index: true },
    published: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Service: Model<IService> =
  mongoose.models.Service || mongoose.model<IService>("Service", ServiceSchema);
