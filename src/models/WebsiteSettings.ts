import mongoose, { Schema, type Document, type Model } from "mongoose";
import { DEFAULT_LOCATION } from "../lib/contacts";
import { DEFAULT_LEADERS, type LeaderProfile } from "../lib/leaders";

export interface IWhyChooseItem {
  title: string;
  titleNe: string;
  description: string;
  descriptionNe: string;
}

export interface IHeroSlide {
  image: string;
  eyebrow: string;
  headline: string;
  headlineNe: string;
  highlight: string;
  highlightNe: string;
  subtext: string;
  subtextNe: string;
}

export interface ISimpleLabelItem {
  title: string;
  titleNe: string;
}

export interface IProcessStepItem {
  title: string;
  titleNe: string;
  subtitle: string;
  subtitleNe: string;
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
  heroHeadlineHighlight: string;
  heroHeadlineHighlightNe: string;
  heroSubtext: string;
  heroSubtextNe: string;
  heroImageUrl: string;
  heroSlides: IHeroSlide[];
  heroTrustItems: ISimpleLabelItem[];
  aboutTitle: string;
  aboutTitleNe: string;
  aboutBody: string;
  aboutBodyNe: string;
  aboutImageUrl: string;
  aboutBadgeValue: string;
  aboutBadgeLabel: string;
  aboutHighlights: ISimpleLabelItem[];
  leaders: LeaderProfile[];
  workingProcess: IProcessStepItem[];
  ctaTitle: string;
  ctaTitleNe: string;
  ctaHighlight: string;
  ctaHighlightNe: string;
  ctaSubtitle: string;
  ctaSubtitleNe: string;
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

const HeroSlideSchema = new Schema<IHeroSlide>(
  {
    image: { type: String, required: true, trim: true },
    eyebrow: { type: String, default: "", trim: true },
    headline: { type: String, required: true, trim: true },
    headlineNe: { type: String, default: "", trim: true },
    highlight: { type: String, default: "", trim: true },
    highlightNe: { type: String, default: "", trim: true },
    subtext: { type: String, default: "", trim: true },
    subtextNe: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const SimpleLabelSchema = new Schema<ISimpleLabelItem>(
  {
    title: { type: String, required: true, trim: true },
    titleNe: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const ProcessStepSchema = new Schema<IProcessStepItem>(
  {
    title: { type: String, required: true, trim: true },
    titleNe: { type: String, default: "", trim: true },
    subtitle: { type: String, default: "", trim: true },
    subtitleNe: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const LeaderSchema = new Schema<LeaderProfile>(
  {
    name: { type: String, required: true, trim: true },
    nameNe: { type: String, default: "", trim: true },
    role: { type: String, default: "", trim: true },
    roleNe: { type: String, default: "", trim: true },
    bio: { type: String, default: "", trim: true },
    bioNe: { type: String, default: "", trim: true },
    expertise: { type: [SimpleLabelSchema], default: [] },
    phone: { type: String, default: "", trim: true },
    whatsapp: { type: String, default: "", trim: true },
    image: { type: String, default: "", trim: true },
    businessContact: { type: Boolean, default: true },
  },
  { _id: false }
);

const WebsiteSettingsSchema = new Schema<IWebsiteSettings>(
  {
    singletonKey: { type: String, default: "primary", unique: true },
    businessName: { type: String, default: "Sharma Aluminium Udhyog", trim: true },
    tagline: {
      type: String,
      default: "Aluminium Fabrication, Glass Solutions & Architectural Works",
      trim: true,
    },
    logoUrl: { type: String, default: "", trim: true },
    logoPublicId: { type: String, default: "", trim: true },
    address: { type: String, default: DEFAULT_LOCATION.address, trim: true },
    city: { type: String, default: "Janakpur, Madhesh Province, Nepal", trim: true },
    phone: { type: String, default: "", trim: true },
    whatsappNumber: { type: String, default: "", trim: true },
    email: { type: String, default: "", trim: true },
    googleMapsUrl: { type: String, default: DEFAULT_LOCATION.googleMapsUrl, trim: true },
    googleMapsEmbedUrl: {
      type: String,
      default: DEFAULT_LOCATION.googleMapsEmbedUrl,
      trim: true,
    },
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
        "Complete aluminium, glass, UPVC and custom fabrication solutions in Janakpur.",
      trim: true,
    },
    heroEyebrow: {
      type: String,
      default: "ALUMINIUM  |  GLASS  |  UPVC  |  FABRICATION",
      trim: true,
    },
    heroHeadline: {
      type: String,
      default: "Precision Aluminium Solutions.",
      trim: true,
    },
    heroHeadlineNe: {
      type: String,
      default: "सटीक आल्मुनियम समाधान।",
      trim: true,
    },
    heroHeadlineHighlight: {
      type: String,
      default: "Built to Last.",
      trim: true,
    },
    heroHeadlineHighlightNe: {
      type: String,
      default: "टिकाउ निर्माण।",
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
    heroSlides: { type: [HeroSlideSchema], default: [] },
    heroTrustItems: {
      type: [SimpleLabelSchema],
      default: [
        { title: "Durable & Reliable", titleNe: "टिकाउ र भरपर्दो" },
        { title: "Custom Fabrication", titleNe: "कस्टम निर्माण" },
        { title: "Professional Installation", titleNe: "दक्ष जडान" },
      ],
    },
    aboutTitle: {
      type: String,
      default: "Sharma Aluminium Udhyog",
      trim: true,
    },
    aboutTitleNe: {
      type: String,
      default: "शर्मा आल्मुनियम उद्योग",
      trim: true,
    },
    aboutBody: {
      type: String,
      default:
        "A trusted name in aluminium fabrication and glass solutions in Janakpur. We provide high-quality aluminium, glass, UPVC and custom fabrication works for residential, commercial and industrial projects.",
      trim: true,
    },
    aboutBodyNe: {
      type: String,
      default:
        "Sharma Aluminium Udhyog ले जनकपुर तथा मधेश प्रदेश, नेपालमा घर, कार्यालय र व्यावसायिक भवनहरूका लागि कस्टम आल्मुनियम फ्याब्रिकेसन, आर्किटेक्चरल ग्लास जडान, UPVC झ्याल-ढोका र इन्टेरियर/एक्सटेरियर समाधानहरू प्रदान गर्दछ।",
      trim: true,
    },
    aboutImageUrl: { type: String, default: "/images/service-windows.jpg", trim: true },
    aboutBadgeValue: { type: String, default: "Janakpur", trim: true },
    aboutBadgeLabel: { type: String, default: "Custom Fabrication", trim: true },
    aboutHighlights: {
      type: [SimpleLabelSchema],
      default: [
        { title: "Quality Materials", titleNe: "गुणस्तरीय सामग्री" },
        { title: "Skilled Team", titleNe: "दक्ष टोली" },
        { title: "Customer Support", titleNe: "ग्राहक सहयोग" },
      ],
    },
    leaders: { type: [LeaderSchema], default: DEFAULT_LEADERS },
    workingProcess: {
      type: [ProcessStepSchema],
      default: [
        { title: "1. Inquiry", titleNe: "१. सोधपुछ", subtitle: "Share Your Requirement", subtitleNe: "आवश्यकता पठाउनुहोस्" },
        { title: "2. Discussion", titleNe: "२. छलफल", subtitle: "Project & Design", subtitleNe: "प्रोजेक्ट र डिजाइन" },
        { title: "3. Measurement", titleNe: "३. नापजाँच", subtitle: "On-Site / As Needed", subtitleNe: "साइटमा नाप" },
        { title: "4. Quotation", titleNe: "४. कोटेशन", subtitle: "Get Best Estimate", subtitleNe: "सही अनुमान प्राप्त गर्नुहोस्" },
        { title: "5. Fabrication", titleNe: "५. निर्माण", subtitle: "In Our Workshop", subtitleNe: "हाम्रो वर्कशपमा" },
        { title: "6. Installation", titleNe: "६. जडान", subtitle: "Professional Setup", subtitleNe: "व्यावसायिक जडान" },
      ],
    },
    ctaTitle: { type: String, default: "Need a", trim: true },
    ctaTitleNe: { type: String, default: "के तपाईंलाई", trim: true },
    ctaHighlight: { type: String, default: "Custom Solution?", trim: true },
    ctaHighlightNe: { type: String, default: "कस्टम समाधान चाहिन्छ?", trim: true },
    ctaSubtitle: {
      type: String,
      default: "Get a free quotation for your aluminium, glass or fabrication project today.",
      trim: true,
    },
    ctaSubtitleNe: {
      type: String,
      default: "तपाईंको आल्मुनियम, ग्लास वा फ्याब्रिकेसन परियोजनाको लागि आजै निःशुल्क कोटेशन लिनुहोस्।",
      trim: true,
    },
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
      default: "Sharma Aluminium Udhyog | Aluminium & Glass Fabrication in Janakpur, Nepal",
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
