import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IGalleryItem extends Document {
  title: string;
  titleNe: string;
  category: string;
  imageUrl: string;
  publicId: string;
  caption: string;
  order: number;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GalleryItemSchema = new Schema<IGalleryItem>(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    titleNe: { type: String, default: "", trim: true, maxlength: 200 },
    category: { type: String, required: true, trim: true, index: true },
    imageUrl: { type: String, required: true, trim: true },
    publicId: { type: String, default: "", trim: true },
    caption: { type: String, default: "", trim: true, maxlength: 300 },
    order: { type: Number, default: 0, index: true },
    published: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const GalleryItem: Model<IGalleryItem> =
  mongoose.models.GalleryItem || mongoose.model<IGalleryItem>("GalleryItem", GalleryItemSchema);
