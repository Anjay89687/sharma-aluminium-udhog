import { connectDB, isDatabaseConfigured } from "./db";
import { Category } from "@/models/Category";
import { Product } from "@/models/Product";
import { Service } from "@/models/Service";
import { Project } from "@/models/Project";
import { GalleryItem } from "@/models/GalleryItem";
import { Testimonial } from "@/models/Testimonial";
import { WebsiteSettings } from "@/models/WebsiteSettings";

export interface PublicSettings {
  businessName: string;
  tagline: string;
  logoUrl: string;
  address: string;
  city: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  businessHours: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  youtubeUrl: string;
  websiteDescription: string;
  footerContent: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroHeadlineNe: string;
  heroSubtext: string;
  heroSubtextNe: string;
  heroImageUrl: string;
  aboutTitle: string;
  aboutTitleNe: string;
  aboutBody: string;
  aboutBodyNe: string;
  aboutImageUrl: string;
  whyChooseUs: Array<{
    title: string;
    titleNe: string;
    description: string;
    descriptionNe: string;
  }>;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  ogImageUrl: string;
  quotationTerms: string;
}

export const DEFAULT_SETTINGS: PublicSettings = {
  businessName: "Sharma Aluminium Udhog",
  tagline: "Aluminium Fabrication, Glass Solutions & Architectural Works",
  logoUrl: "",
  address: "",
  city: "Janakpur, Madhesh Province, Nepal",
  phone: "",
  whatsappNumber: "",
  email: "",
  googleMapsUrl: "",
  googleMapsEmbedUrl: "",
  businessHours: "",
  facebookUrl: "",
  instagramUrl: "",
  tiktokUrl: "",
  youtubeUrl: "",
  websiteDescription:
    "Aluminium fabrication, glass installations, UPVC systems, and architectural interior/exterior solutions in Janakpur, Madhesh Province, Nepal.",
  footerContent:
    "Custom architectural aluminium fabrication and glass solutions built to exact project specifications.",
  heroEyebrow: "Janakpur, Madhesh Province, Nepal",
  heroHeadline: "Precision Aluminium Solutions. Built to Last.",
  heroHeadlineNe: "सटीक आल्मुनियम समाधान। टिकाउ निर्माण।",
  heroSubtext:
    "Premium aluminium fabrication, glass installations and architectural solutions designed for modern spaces.",
  heroSubtextNe:
    "आधुनिक आवासीय तथा व्यावसायिक स्थानका लागि गुणस्तरीय आल्मुनियम फ्याब्रिकेसन, ग्लास जडान र आर्किटेक्चरल समाधान।",
  heroImageUrl: "/images/hero-aluminium.jpg",
  aboutTitle: "Architectural Aluminium & Glass Craftsmanship",
  aboutTitleNe: "आर्किटेक्चरल आल्मुनियम र ग्लास कार्य",
  aboutBody:
    "Sharma Aluminium Udhog delivers custom aluminium fabrication, architectural glass installations, UPVC window and door systems, and interior/exterior metal solutions for homes, offices, and commercial properties in Janakpur and across Madhesh Province, Nepal.",
  aboutBodyNe:
    "Sharma Aluminium Udhog ले जनकपुर तथा मधेश प्रदेश, नेपालमा घर, कार्यालय र व्यावसायिक भवनहरूका लागि कस्टम आल्मुनियम फ्याब्रिकेसन, आर्किटेक्चरल ग्लास जडान, UPVC झ्याल-ढोका र इन्टेरियर/एक्सटेरियर समाधानहरू प्रदान गर्दछ।",
  aboutImageUrl: "/images/service-windows.jpg",
  whyChooseUs: [
    {
      title: "Material Quality",
      titleNe: "सामग्रीको गुणस्तर",
      description:
        "Carefully selected aluminium profiles, architectural glass, and hardware tailored to each installation.",
      descriptionNe: "हरेक जडानका लागि उपयुक्त आल्मुनियम प्रोफाइल, ग्लास र हार्डवेयरको छनौट।",
    },
    {
      title: "Skilled Workmanship",
      titleNe: "दक्ष कारीगरी",
      description:
        "Measured cutting, clean joinery, and attentive on-site installation focused on alignment and finish.",
      descriptionNe: "सटीक कटिङ, सफा फिनिसिङ र व्यवस्थित साइट जडान।",
    },
    {
      title: "Custom Fabrication",
      titleNe: "कस्टम समाधान",
      description:
        "Every window, door, partition, railing, and cabinet is built to your site dimensions and finish preference.",
      descriptionNe: "तपाईंको साइटको नाप र डिजाइन छनौटअनुसार निर्माण।",
    },
    {
      title: "Responsive Support",
      titleNe: "सहयोगी सेवा",
      description:
        "Direct communication from inquiry and measurement through quotation in NPR and final handover.",
      descriptionNe: "सोधपुछदेखि नापजाँच, NPR कोटेशन र हस्तान्तरणसम्म स्पष्ट संवाद।",
    },
  ],
  seoTitle: "Sharma Aluminium Udhog | Aluminium & Glass Fabrication in Janakpur, Nepal",
  seoDescription:
    "Aluminium windows, doors, sliding systems, glass partitions, shower glass, UPVC windows, ACP cladding, railings, and custom fabrication in Janakpur, Madhesh Province, Nepal.",
  seoKeywords:
    "Aluminium Work in Janakpur, Aluminium Windows Janakpur, Aluminium Doors Janakpur, Glass Work Janakpur, Aluminium Fabrication Nepal, UPVC Windows Janakpur",
  ogImageUrl: "/images/hero-aluminium.jpg",
  quotationTerms:
    "1. Final pricing is confirmed after on-site measurement and specification approval.\n2. All amounts are quoted in Nepalese Rupees (NPR).\n3. Delivery and installation timelines are scheduled after order confirmation.",
};

export function serializeDoc<T>(doc: T): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

export async function getPublicSettings(): Promise<PublicSettings> {
  if (!isDatabaseConfigured()) return DEFAULT_SETTINGS;
  try {
    await connectDB();
    const doc = await WebsiteSettings.findOne({ singletonKey: "primary" }).lean();
    if (!doc) return DEFAULT_SETTINGS;
    return {
      ...DEFAULT_SETTINGS,
      ...serializeDoc(doc),
      whyChooseUs:
        Array.isArray(doc.whyChooseUs) && doc.whyChooseUs.length > 0
          ? serializeDoc(doc.whyChooseUs)
          : DEFAULT_SETTINGS.whyChooseUs,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export interface CategoryDTO {
  _id: string;
  name: string;
  nameNe: string;
  slug: string;
  description: string;
  descriptionNe: string;
  image: string;
  order: number;
  isActive: boolean;
}

export async function getActiveCategories(): Promise<CategoryDTO[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await connectDB();
    const docs = await Category.find({ isActive: true }).sort({ order: 1, name: 1 }).lean();
    return serializeDoc(docs) as unknown as CategoryDTO[];
  } catch {
    return [];
  }
}

export interface ServiceDTO {
  _id: string;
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
}

export async function getPublishedServices(): Promise<ServiceDTO[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await connectDB();
    const docs = await Service.find({ published: true }).sort({ order: 1, name: 1 }).lean();
    return serializeDoc(docs) as unknown as ServiceDTO[];
  } catch {
    return [];
  }
}

export interface ProductDTO {
  _id: string;
  name: string;
  nameNe: string;
  slug: string;
  category: CategoryDTO | string;
  shortDescription: string;
  shortDescriptionNe: string;
  description: string;
  descriptionNe: string;
  images: Array<{ url: string; publicId: string; alt: string }>;
  specifications: Array<{ label: string; value: string }>;
  colors: string[];
  materials: string[];
  dimensions: string;
  featured: boolean;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
}

export async function getFeaturedProducts(limit = 6): Promise<ProductDTO[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await connectDB();
    const docs = await Product.find({ published: true, featured: true })
      .populate("category", "name nameNe slug")
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    return serializeDoc(docs) as unknown as ProductDTO[];
  } catch {
    return [];
  }
}

export async function getPublishedProducts(limit = 24): Promise<ProductDTO[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await connectDB();
    const docs = await Product.find({ published: true })
      .populate("category", "name nameNe slug")
      .sort({ featured: -1, createdAt: -1 })
      .limit(limit)
      .lean();
    return serializeDoc(docs) as unknown as ProductDTO[];
  } catch {
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<ProductDTO | null> {
  if (!isDatabaseConfigured()) return null;
  try {
    await connectDB();
    const doc = await Product.findOne({ slug, published: true })
      .populate("category", "name nameNe slug")
      .lean();
    return doc ? (serializeDoc(doc) as unknown as ProductDTO) : null;
  } catch {
    return null;
  }
}

export async function getRelatedProducts(
  categoryId: string,
  excludeId: string,
  limit = 4
): Promise<ProductDTO[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await connectDB();
    const docs = await Product.find({
      published: true,
      category: categoryId,
      _id: { $ne: excludeId },
    })
      .populate("category", "name nameNe slug")
      .sort({ featured: -1, createdAt: -1 })
      .limit(limit)
      .lean();
    return serializeDoc(docs) as unknown as ProductDTO[];
  } catch {
    return [];
  }
}

export interface ProjectDTO {
  _id: string;
  title: string;
  titleNe: string;
  slug: string;
  category: string;
  description: string;
  descriptionNe: string;
  location: string;
  completionDate?: string;
  coverImage: string;
  galleryImages: Array<{ url: string; publicId: string; alt: string }>;
  featured: boolean;
  published: boolean;
  createdAt: string;
}

export async function getFeaturedProjects(limit = 4): Promise<ProjectDTO[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await connectDB();
    const docs = await Project.find({ published: true, featured: true })
      .sort({ completionDate: -1, createdAt: -1 })
      .limit(limit)
      .lean();
    return serializeDoc(docs) as unknown as ProjectDTO[];
  } catch {
    return [];
  }
}

export async function getPublishedProjects(): Promise<ProjectDTO[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await connectDB();
    const docs = await Project.find({ published: true })
      .sort({ featured: -1, completionDate: -1, createdAt: -1 })
      .lean();
    return serializeDoc(docs) as unknown as ProjectDTO[];
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectDTO | null> {
  if (!isDatabaseConfigured()) return null;
  try {
    await connectDB();
    const doc = await Project.findOne({ slug, published: true }).lean();
    return doc ? (serializeDoc(doc) as unknown as ProjectDTO) : null;
  } catch {
    return null;
  }
}

export async function getRelatedProjects(
  category: string,
  excludeId: string,
  limit = 3
): Promise<ProjectDTO[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await connectDB();
    const docs = await Project.find({
      published: true,
      category: category as "Residential" | "Commercial" | "Office" | "Glass Installation" | "Aluminium Windows" | "Aluminium Doors" | "Custom Fabrication",
      _id: { $ne: excludeId },
    })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    return serializeDoc(docs) as unknown as ProjectDTO[];
  } catch {
    return [];
  }
}

export interface GalleryItemDTO {
  _id: string;
  title: string;
  titleNe: string;
  category: string;
  imageUrl: string;
  caption: string;
  order: number;
  published: boolean;
}

export async function getPublishedGallery(): Promise<GalleryItemDTO[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await connectDB();
    const docs = await GalleryItem.find({ published: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return serializeDoc(docs) as unknown as GalleryItemDTO[];
  } catch {
    return [];
  }
}

export interface TestimonialDTO {
  _id: string;
  customerName: string;
  roleOrLocation: string;
  quote: string;
  quoteNe: string;
  projectType: string;
  approved: boolean;
  order: number;
}

export async function getApprovedTestimonials(): Promise<TestimonialDTO[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    await connectDB();
    const docs = await Testimonial.find({ approved: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return serializeDoc(docs) as unknown as TestimonialDTO[];
  } catch {
    return [];
  }
}
