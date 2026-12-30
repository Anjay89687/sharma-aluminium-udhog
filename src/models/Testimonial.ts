import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ITestimonial extends Document {
  customerName: string;
  roleOrLocation: string;
  quote: string;
  quoteNe: string;
  projectType: string;
  approved: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    customerName: { type: String, required: true, trim: true, maxlength: 120 },
    roleOrLocation: { type: String, default: "", trim: true, maxlength: 140 },
    quote: { type: String, required: true, trim: true, maxlength: 1000 },
    quoteNe: { type: String, default: "", trim: true, maxlength: 1200 },
    projectType: { type: String, default: "", trim: true, maxlength: 120 },
    approved: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

export const Testimonial: Model<ITestimonial> =
  mongoose.models.Testimonial || mongoose.model<ITestimonial>("Testimonial", TestimonialSchema);
