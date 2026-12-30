import mongoose, { Schema, type Document, type Model } from "mongoose";
import type { IImageItem } from "./Product";

export interface IProject extends Document {
  title: string;
  titleNe: string;
  slug: string;
  category:
    | "Residential"
    | "Commercial"
    | "Office"
    | "Glass Installation"
    | "Aluminium Windows"
    | "Aluminium Doors"
    | "Custom Fabrication";
  description: string;
  descriptionNe: string;
  location: string;
  completionDate?: Date;
  coverImage: string;
  coverImagePublicId: string;
  galleryImages: IImageItem[];
  featured: boolean;
  published: boolean;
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

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    titleNe: { type: String, default: "", trim: true, maxlength: 220 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    category: {
      type: String,
      enum: [
        "Residential",
        "Commercial",
        "Office",
        "Glass Installation",
        "Aluminium Windows",
        "Aluminium Doors",
        "Custom Fabrication",
      ],
      required: true,
      index: true,
    },
    description: { type: String, default: "", trim: true, maxlength: 5000 },
    descriptionNe: { type: String, default: "", trim: true, maxlength: 6000 },
    location: { type: String, default: "", trim: true, maxlength: 200 },
    completionDate: { type: Date },
    coverImage: { type: String, default: "", trim: true },
    coverImagePublicId: { type: String, default: "", trim: true },
    galleryImages: { type: [ImageSubSchema], default: [] },
    featured: { type: Boolean, default: false, index: true },
    published: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);
