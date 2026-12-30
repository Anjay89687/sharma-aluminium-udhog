import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IWhyChooseItem {
  title: string;
  titleNe: string;
  description: string;
  descriptionNe: string;
}

export interface IWebsiteSettings extends Document {
  singletonKey: string;
  businessName: string;
  tagline: string;
  logoUrl: string;
  logoPublicId: string;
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
  whyChooseUs: IWhyChooseItem[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  ogImageUrl: string;
  quotationTerms: string;
  updatedAt: Date;
}

const WhyItemSchema = new Schema<IWhyChooseItem>(
  {
    title: { type: String, required: true, trim: true },
    titleNe: { type: String, default: "", trim: true },
    description: { type: String, required: true, trim: true },
    descriptionNe: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const WebsiteSettingsSchema = new Schema<IWebsiteSettings>(
  {
    singletonKey: { type: String, default: "primary", unique: true },
    businessName: { type: String, default: "Sharma Aluminium Udhog", trim: true },
    tagline: {
      type: String,
      default: "Aluminium Fabrication, Glass Solutions & Architectural Works",
      trim: true,
    },
    logoUrl: { type: String, default: "", trim: true },
    logoPublicId: { type: String, default: "", trim: true },
    address: { type: String, default: "", trim: true },
    city: { type: String, default: "Janakpur, Madhesh Province, Nepal", trim: true },
    phone: { type: String, default: "", trim: true },
    whatsappNumber: { type: String, default: "", trim: true },
    email: { type: String, default: "", trim: true },
    googleMapsUrl: { type: String, default: "", trim: true },
    googleMapsEmbedUrl: { type: String, default: "", trim: true },
    businessHours: { type: String, default: "", trim: true },
    facebookUrl: { type: String, default: "", trim: true },
    instagramUrl: { type: String, default: "", trim: true },
    tiktokUrl: { type: String, default: "", trim: true },
    youtubeUrl: { type: String, default: "", trim: true },
    websiteDescription: {
      type: String,
      default:
        "Aluminium fabrication, glass installations, UPVC systems, and architectural interior/exterior solutions in Janakpur, Madhesh Province, Nepal.",
      trim: true,
    },
    footerContent: {
      type: String,
      default:
        "Custom architectural aluminium fabrication and glass solutions built to exact project specifications.",
      trim: true,
    },
    heroEyebrow: { type: String, default: "Janakpur, Madhesh Province, Nepal", trim: true },
    heroHeadline: {
      type: String,
      default: "Precision Aluminium Solutions. Built to Last.",
      trim: true,
    },
    heroHeadlineNe: {
      type: String,
      default: "सटीक आल्मुनियम समाधान। टिकाउ निर्माण।",
      trim: true,
    },
    heroSubtext: {
      type: String,
      default:
        "Premium aluminium fabrication, glass installations and architectural solutions designed for modern spaces.",
      trim: true,
    },
    heroSubtextNe: {
      type: String,
      default:
        "आधुनिक आवासीय तथा व्यावसायिक स्थानका लागि गुणस्तरीय आल्मुनियम फ्याब्रिकेसन, ग्लास जडान र आर्किटेक्चरल समाधान।",
      trim: true,
    },
    heroImageUrl: { type: String, default: "/images/hero-aluminium.jpg", trim: true },
    aboutTitle: {
      type: String,
      default: "Architectural Aluminium & Glass Craftsmanship",
      trim: true,
    },
    aboutTitleNe: {
      type: String,
      default: "आर्किटेक्चरल आल्मुनियम र ग्लास कार्य",
      trim: true,
    },
    aboutBody: {
      type: String,
      default:
        "Sharma Aluminium Udhog delivers custom aluminium fabrication, architectural glass installations, UPVC window and door systems, and interior/exterior metal solutions for homes, offices, and commercial properties in Janakpur and across Madhesh Province, Nepal. Every piece is measured, fabricated, and installed around your specific project requirements.",
      trim: true,
    },
    aboutBodyNe: {
      type: String,
      default:
        "Sharma Aluminium Udhog ले जनकपुर तथा मधेश प्रदेश, नेपालमा घर, कार्यालय र व्यावसायिक भवनहरूका लागि कस्टम आल्मुनियम फ्याब्रिकेसन, आर्किटेक्चरल ग्लास जडान, UPVC झ्याल-ढोका र इन्टेरियर/एक्सटेरियर समाधानहरू प्रदान गर्दछ।",
      trim: true,
    },
    aboutImageUrl: { type: String, default: "/images/service-windows.jpg", trim: true },
    whyChooseUs: {
      type: [WhyItemSchema],
      default: [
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
    },
    seoTitle: {
      type: String,
      default: "Sharma Aluminium Udhog | Aluminium & Glass Fabrication in Janakpur, Nepal",
      trim: true,
    },
    seoDescription: {
      type: String,
      default:
        "Aluminium windows, doors, sliding systems, glass partitions, shower glass, UPVC windows, ACP cladding, railings, and custom fabrication in Janakpur, Madhesh Province, Nepal.",
      trim: true,
    },
    seoKeywords: {
      type: String,
      default:
        "Aluminium Work in Janakpur, Aluminium Windows Janakpur, Aluminium Doors Janakpur, Glass Work Janakpur, Aluminium Fabrication Nepal, UPVC Windows Janakpur",
      trim: true,
    },
    ogImageUrl: { type: String, default: "/images/hero-aluminium.jpg", trim: true },
    quotationTerms: {
      type: String,
      default:
        "1. Final pricing is confirmed after on-site measurement and specification approval.\n2. All amounts are quoted in Nepalese Rupees (NPR).\n3. Delivery and installation timelines are scheduled after order confirmation.",
      trim: true,
    },
  },
  { timestamps: true }
);

export const WebsiteSettings: Model<IWebsiteSettings> =
  mongoose.models.WebsiteSettings ||
  mongoose.model<IWebsiteSettings>("WebsiteSettings", WebsiteSettingsSchema);
