import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { Admin } from "../src/models/Admin";
import { Category } from "../src/models/Category";
import { Service } from "../src/models/Service";
import { WebsiteSettings } from "../src/models/WebsiteSettings";

const INITIAL_CATEGORIES = [
  { name: "Aluminium Windows", nameNe: "आल्मुनियम झ्याल", slug: "aluminium-windows", image: "/images/service-windows.jpg" },
  { name: "Aluminium Doors", nameNe: "आल्मुनियम ढोका", slug: "aluminium-doors", image: "/images/service-windows.jpg" },
  { name: "Sliding Windows", nameNe: "स्लाइडिङ झ्याल", slug: "sliding-windows", image: "/images/service-windows.jpg" },
  { name: "Sliding Doors", nameNe: "स्लाइडिङ ढोका", slug: "sliding-doors", image: "/images/service-windows.jpg" },
  { name: "Glass Work", nameNe: "ग्लास कार्य", slug: "glass-work", image: "/images/service-partitions.jpg" },
  { name: "Glass Partitions", nameNe: "ग्लास पार्टिसन", slug: "glass-partitions", image: "/images/service-partitions.jpg" },
  { name: "Shower Glass", nameNe: "शावर ग्लास", slug: "shower-glass", image: "/images/service-shower.jpg" },
  { name: "Office Partitions", nameNe: "अफिस पार्टिसन", slug: "office-partitions", image: "/images/service-partitions.jpg" },
  { name: "UPVC Windows and Doors", nameNe: "UPVC झ्याल र ढोका", slug: "upvc-windows-and-doors", image: "/images/service-windows.jpg" },
  { name: "Steel Fabrication", nameNe: "स्टील फ्याब्रिकेसन", slug: "steel-fabrication", image: "/images/service-cladding.jpg" },
  { name: "Aluminium Railings", nameNe: "आल्मुनियम रेलिङ", slug: "aluminium-railings", image: "/images/service-cladding.jpg" },
  { name: "Handrails", nameNe: "ह्यान्डरेल", slug: "handrails", image: "/images/service-cladding.jpg" },
  { name: "ACP Cladding", nameNe: "ACP क्ल्याडिङ", slug: "acp-cladding", image: "/images/service-cladding.jpg" },
  { name: "Aluminium Kitchen Cabinets", nameNe: "आल्मुनियम किचेन क्याबिनेट", slug: "aluminium-kitchen-cabinets", image: "/images/service-kitchen.jpg" },
  { name: "Custom Aluminium Fabrication", nameNe: "कस्टम आल्मुनियम फ्याब्रिकेसन", slug: "custom-aluminium-fabrication", image: "/images/hero-aluminium.jpg" },
  { name: "Interior and Exterior Solutions", nameNe: "इन्टेरियर र एक्सटेरियर समाधान", slug: "interior-and-exterior-solutions", image: "/images/service-cladding.jpg" },
];

const INITIAL_SERVICES = [
  {
    name: "Aluminium Windows & Doors",
    nameNe: "आल्मुनियम झ्याल र ढोका",
    slug: "aluminium-windows-doors",
    shortDescription:
      "Custom sliding, casement, and fixed aluminium frames fabricated to your exact openings.",
    shortDescriptionNe: "तपाईंको नापअनुसार तयार पारिने स्लाइडिङ, केसमेन्ट र फिक्स्ड आल्मुनियम फ्रेमहरू।",
    description:
      "We fabricate aluminium window and door systems engineered for everyday usability, clean sightlines, and long-term structural alignment across residential and commercial spaces.",
    descriptionNe: "आवासीय र व्यावसायिक स्थानका लागि टिकाउ र आकर्षक आल्मुनियम झ्याल तथा ढोका प्रणाली।",
    image: "/images/service-windows.jpg",
    features: ["Sliding & casement profiles", "Custom colour finishes", "On-site measurement & fitting"],
    order: 1,
  },
  {
    name: "Glass Partitions & Office Glazing",
    nameNe: "ग्लास पार्टिसन र अफिस ग्लेजिङ",
    slug: "glass-partitions-office-glazing",
    shortDescription:
      "Frameless and aluminium-framed glass partitions that bring natural daylight into workspaces.",
    shortDescriptionNe: "कार्यालय र व्यावसायिक स्थानका लागि आधुनिक ग्लास पार्टिसन समाधान।",
    description:
      "Create bright, quiet, and modern interiors with custom tempered glass partitions, cabin doors, and storefront glazing fitted with brushed or matte black aluminium channels.",
    descriptionNe: "उज्यालो र आधुनिक इन्टेरियरका लागि कस्टम टेम्पर्ड ग्लास पार्टिसन र ढोका जडान।",
    image: "/images/service-partitions.jpg",
    features: ["Office cabin partitions", "Tempered glass doors", "Acoustic gasket detailing"],
    order: 2,
  },
  {
    name: "ACP Cladding & Exterior Facades",
    nameNe: "ACP क्ल्याडिङ र एक्सटेरियर फसाड",
    slug: "acp-cladding-exterior-facades",
    shortDescription:
      "Architectural Aluminium Composite Panel cladding, louvers, and balcony railings.",
    shortDescriptionNe: "भवन बाहिरी भागका लागि ACP क्ल्याडिङ, लुभर्स र बालकोनी रेलिङ।",
    description:
      "Weather-resistant exterior cladding and architectural framing built to give commercial storefronts and modern residences crisp geometric elevation lines.",
    descriptionNe: "व्यावसायिक तथा आवासीय भवनको आधुनिक लुकका लागि टिकाउ एक्सटेरियर क्ल्याडिङ।",
    image: "/images/service-cladding.jpg",
    features: ["Exterior ACP panelling", "Aluminium & glass railings", "Structural handrails"],
    order: 3,
  },
  {
    name: "Modular Aluminium Kitchens",
    nameNe: "मोड्युलर आल्मुनियम किचेन",
    slug: "modular-aluminium-kitchens",
    shortDescription:
      "Moisture-resistant anodized aluminium kitchen cabinets tailored for practical storage.",
    shortDescriptionNe: "टिकाउ, पानी नबिग्रिने आधुनिक आल्मुनियम किचेन क्याबिनेट।",
    description:
      "Custom kitchen cabinetry combining anodized aluminium carcass systems, sleek shutter finishes, and glass upper display cabinets built for easy maintenance.",
    descriptionNe: "सजिलै सफा हुने र लामो समय टिक्ने कस्टम आल्मुनियम किचेन प्रणाली।",
    image: "/images/service-kitchen.jpg",
    features: ["Moisture-resistant structure", "Glass display cabinets", "Custom layout planning"],
    order: 4,
  },
  {
    name: "Shower Glass Enclosures",
    nameNe: "शावर ग्लास इन्क्लोजर",
    slug: "shower-glass-enclosures",
    shortDescription:
      "Minimalist tempered glass shower partitions with corrosion-resistant hardware.",
    shortDescriptionNe: "बाथरूमका लागि आधुनिक र सफा टेम्पर्ड शावर ग्लास इन्क्लोजर।",
    description:
      "Separate wet and dry bathroom zones cleanly using frameless or semi-framed tempered glass panels, aluminium channels, and reliable sealing.",
    descriptionNe: "फ्रेमलेस वा सेमी-फ्रेम्ड टेम्पर्ड ग्लास प्यानलद्वारा आधुनिक बाथरूम विभाजन।",
    image: "/images/service-shower.jpg",
    features: ["Frameless & framed options", "Water-seal detailing", "Brushed & matte hardware"],
    order: 5,
  },
  {
    name: "UPVC & Custom Metal Works",
    nameNe: "UPVC र कस्टम मेटल कार्य",
    slug: "upvc-custom-metal-works",
    shortDescription:
      "UPVC window systems, steel fabrication, and bespoke architectural metal solutions.",
    shortDescriptionNe: "UPVC झ्याल-ढोका, स्टील फ्याब्रिकेसन र कस्टम मेटल समाधान।",
    description:
      "From acoustic UPVC windows to custom steel fabrication, handrails, and interior/exterior structures, we build around architectural drawings and site needs.",
    descriptionNe: "आर्किटेक्चरल नक्सा र साइट आवश्यकताअनुसार कस्टम UPVC र मेटल निर्माण।",
    image: "/images/hero-aluminium.jpg",
    features: ["UPVC windows & doors", "Steel fabrication", "Project-specific custom builds"],
    order: 6,
  },
];

async function run() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is required to run the seed script.");
  }

  await mongoose.connect(uri);
  console.log("Connected to MongoDB.");

  for (let i = 0; i < INITIAL_CATEGORIES.length; i++) {
    const cat = INITIAL_CATEGORIES[i];
    await Category.updateOne(
      { slug: cat.slug },
      { $setOnInsert: { ...cat, order: i + 1, isActive: true, description: "", descriptionNe: "" } },
      { upsert: true }
    );
  }
  console.log(`Ensured ${INITIAL_CATEGORIES.length} product categories.`);

  for (const svc of INITIAL_SERVICES) {
    await Service.updateOne(
      { slug: svc.slug },
      { $setOnInsert: { ...svc, published: true } },
      { upsert: true }
    );
  }
  console.log(`Ensured ${INITIAL_SERVICES.length} core services.`);

  await WebsiteSettings.updateOne(
    { singletonKey: "primary" },
    { $setOnInsert: { singletonKey: "primary", businessName: "Sharma Aluminium Udhyog" } },
    { upsert: true }
  );
  console.log("Ensured default WebsiteSettings document.");

  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  const adminName = process.env.SEED_ADMIN_NAME?.trim() || "Administrator";

  if (adminEmail && adminPassword && adminPassword.length >= 8) {
    const existing = await Admin.findOne({ email: adminEmail });
    if (!existing) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await Admin.create({
        name: adminName,
        email: adminEmail,
        passwordHash,
        role: "super_admin",
        isActive: true,
      });
      console.log(`Created super_admin account for ${adminEmail}.`);
    } else {
      console.log(`Admin account ${adminEmail} already exists; skipping password overwrite.`);
    }
  } else {
    console.log(
      "Skipping admin creation: set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD (min 8 chars) to create an initial admin."
    );
  }

  await mongoose.disconnect();
  console.log("Seed completed cleanly.");
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
