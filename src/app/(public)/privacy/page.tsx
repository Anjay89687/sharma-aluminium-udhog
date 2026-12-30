import type { Metadata } from "next";
import { getPublicSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const settings = await getPublicSettings();
  return (
    <main className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl font-semibold text-[#111111]">Privacy Policy</h1>
        <p className="text-sm text-[#52555A] leading-relaxed">
          {settings.businessName} respects your privacy. This policy outlines how we collect and
          use information submitted through our website, inquiry forms, and quotation requests.
        </p>
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#111111]">Information We Collect</h2>
          <p className="text-sm text-[#52555A] leading-relaxed">
            When you submit a contact inquiry or quotation request, we collect details you provide
            such as your name, phone number, email address, project location, approximate
            dimensions, and any optional reference images you upload.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#111111]">How We Use Information</h2>
          <p className="text-sm text-[#52555A] leading-relaxed">
            Your information is used strictly to respond to inquiries, schedule site measurements,
            prepare quotations in NPR, and deliver requested fabrication and installation services.
            We do not sell personal contact details to third parties.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#111111]">Contact</h2>
          <p className="text-sm text-[#52555A] leading-relaxed">
            For questions regarding your submitted data, please contact {settings.businessName}
            {settings.email ? ` at ${settings.email}` : " through our Contact page"}.
          </p>
        </section>
      </div>
    </main>
  );
}
