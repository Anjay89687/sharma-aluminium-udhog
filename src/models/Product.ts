import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IImageItem {
  url: string;
  publicId: string;
  alt: string;
}

export interface ISpecItem {
  label: string;
  value: string;
}

export interface IProduct extends Document {
  name: string;
  nameNe: string;
  slug: string;
  category: mongoose.Types.ObjectId;
  shortDescription: string;
  shortDescriptionNe: string;
  description: string;
  descriptionNe: string;
  images: IImageItem[];
  specifications: ISpecItem[];
  colors: string[];
  materials: string[];
  dimensions: string;
  featured: boolean;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  createdAt: Date;
  updatedAt: Date;
}

const ImageSubSchema = new Schema<IImageItem>(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: "", trim: true },
    alt: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const SpecSubSchema = new Schema<ISpecItem>(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true, maxlength: 160 },
    nameNe: { type: String, default: "", trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true, index: true },
    shortDescription: { type: String, default: "", trim: true, maxlength: 400 },
    shortDescriptionNe: { type: String, default: "", trim: true, maxlength: 500 },
    description: { type: String, default: "", trim: true, maxlength: 5000 },
    descriptionNe: { type: String, default: "", trim: true, maxlength: 6000 },
    images: { type: [ImageSubSchema], default: [] },
    specifications: { type: [SpecSubSchema], default: [] },
    colors: { type: [String], default: [] },
    materials: { type: [String], default: [] },
    dimensions: { type: String, default: "", trim: true, maxlength: 300 },
    featured: { type: Boolean, default: false, index: true },
    published: { type: Boolean, default: true, index: true },
    seoTitle: { type: String, default: "", trim: true, maxlength: 160 },
    seoDescription: { type: String, default: "", trim: true, maxlength: 320 },
  },
  { timestamps: true }
);

ProductSchema.index({ name: "text", shortDescription: "text", description: "text" });

export const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
