/** A person shown under "Meet Our Team". Managed in Admin > Website Content. */
export interface LeaderProfile {
  name: string;
  nameNe: string;
  role: string;
  roleNe: string;
  bio: string;
  bioNe: string;
  expertise: Array<{ title: string; titleNe: string }>;
  phone: string;
  whatsapp: string;
  image: string;
  /** Show this person's number as a business number (header, footer, contact page, PDFs). */
  businessContact: boolean;
}

/** Used until profiles are saved from the admin dashboard. */
export const DEFAULT_LEADERS: LeaderProfile[] = [
  {
    name: "Pappu Narayan Thakur",
    nameNe: "पप्पु नारायण ठाकुर",
    role: "Co-Founder & Aluminium Work Expert",
    roleNe: "सह-संस्थापक तथा आल्मुनियम कार्य विशेषज्ञ",
    bio:
      "As co-founder, Pappu Narayan Thakur is closely involved in the work Sharma Aluminium Udhyog delivers, from aluminium fabrication and glass work to UPVC solutions. He helps customers turn their ideas and site measurements into custom aluminium designs, and follows each project through fabrication and installation.",
    bioNe:
      "सह-संस्थापकका रूपमा पप्पु नारायण ठाकुर शर्मा आल्मुनियम उद्योगको आल्मुनियम फ्याब्रिकेसन, ग्लास कार्य र UPVC समाधानमा प्रत्यक्ष संलग्न हुनुहुन्छ। उहाँ ग्राहकको विचार र साइटको नापलाई कस्टम आल्मुनियम डिजाइनमा ढाल्न सहयोग गर्नुहुन्छ र निर्माणदेखि जडानसम्म परियोजनाको कामलाई अगाडि बढाउनुहुन्छ।",
    expertise: [
      { title: "Aluminium fabrication", titleNe: "आल्मुनियम फ्याब्रिकेसन" },
      { title: "Glass work", titleNe: "ग्लास कार्य" },
      { title: "UPVC solutions", titleNe: "UPVC समाधान" },
      { title: "Custom aluminium designs", titleNe: "कस्टम आल्मुनियम डिजाइन" },
      { title: "Project execution", titleNe: "परियोजना कार्यान्वयन" },
    ],
    phone: "+977-9817606222",
    whatsapp: "+977-9817606222",
    image: "/images/pappu-narayan-thakur.jpg",
    businessContact: true,
  },
  {
    name: "Bijay Sharma",
    nameNe: "विजय शर्मा",
    role: "Co-Founder & Aluminium Work Expert",
    roleNe: "सह-संस्थापक तथा आल्मुनियम कार्य विशेषज्ञ",
    bio:
      "As co-founder, Bijay Sharma works on structural aluminium, glazing, and windows and doors in both aluminium and UPVC. He helps plan projects around the site and the custom design a customer has in mind, and stays involved through to installation.",
    bioNe:
      "सह-संस्थापकका रूपमा विजय शर्मा संरचनात्मक आल्मुनियम, ग्लेजिङ तथा आल्मुनियम र UPVC दुवैका झ्याल-ढोकाको काममा संलग्न हुनुहुन्छ। उहाँ साइट र ग्राहकले चाहेको कस्टम डिजाइनअनुसार परियोजनाको योजना बनाउन सहयोग गर्नुहुन्छ र जडानसम्म संलग्न रहनुहुन्छ।",
    expertise: [
      { title: "Aluminium fabrication and structural solutions", titleNe: "आल्मुनियम फ्याब्रिकेसन र संरचनात्मक समाधान" },
      { title: "Aluminium windows and doors", titleNe: "आल्मुनियम झ्याल र ढोका" },
      { title: "Glass and glazing work", titleNe: "ग्लास र ग्लेजिङ कार्य" },
      { title: "UPVC windows and doors", titleNe: "UPVC झ्याल र ढोका" },
      { title: "Custom aluminium designs", titleNe: "कस्टम आल्मुनियम डिजाइन" },
      { title: "Project planning and installation", titleNe: "परियोजना योजना र जडान" },
    ],
    phone: "+977-9810038424",
    whatsapp: "+977-9810038424",
    image: "/images/bijay-sharma.jpg",
    businessContact: true,
  },
  {
    name: "Ojit Sharma",
    nameNe: "ओजित शर्मा",
    role: "Co-Ordinator",
    roleNe: "संयोजक",
    bio:
      "As co-ordinator, Ojit Sharma looks after customers from their first inquiry onwards. He answers questions and follows up, arranges site visits and measurements, and keeps quotations and project requirements moving between customers and the fabrication and installation teams.",
    bioNe:
      "संयोजकका रूपमा ओजित शर्मा पहिलो सोधपुछदेखि नै ग्राहकको साथमा रहनुहुन्छ। उहाँ ग्राहकका प्रश्नको जवाफ दिनुहुन्छ, साइट भ्रमण र नापजाँचको समय मिलाउनुहुन्छ र कोटेशन तथा परियोजनाका आवश्यकताबारे ग्राहक र निर्माण तथा जडान टोलीबीच समन्वय गर्नुहुन्छ।",
    expertise: [
      { title: "Customer inquiries", titleNe: "ग्राहक सोधपुछ" },
      { title: "Customer communication and follow-ups", titleNe: "ग्राहक सञ्चार र फलोअप" },
      { title: "Site visits and measurements", titleNe: "साइट भ्रमण र नापजाँच" },
      { title: "Quotations and project requirements", titleNe: "कोटेशन र परियोजनाका आवश्यकता" },
      { title: "Fabrication and installation team liaison", titleNe: "निर्माण र जडान टोलीसँग समन्वय" },
      { title: "Project coordination and customer support", titleNe: "परियोजना समन्वय र ग्राहक सहयोग" },
    ],
    phone: "+977-9807867734",
    whatsapp: "+977-9807867734",
    image: "/images/ojit-sharma.jpg",
    businessContact: false,
  },
];
