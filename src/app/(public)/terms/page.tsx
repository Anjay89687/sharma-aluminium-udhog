import type { Metadata } from "next";
import { getPublicSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const settings = await getPublicSettings();
  return (
    <main className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl font-semibold text-[#111111]">Terms & Conditions</h1>
        <p className="text-sm text-[#52555A] leading-relaxed">
          These terms apply to quotations, custom aluminium fabrication, glass work, and
          installation inquiries placed with {settings.businessName}.
        </p>
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#111111]">Quotation & Pricing</h2>
          <p className="text-sm text-[#52555A] leading-relaxed">
            Website listings do not display fixed prices because architectural aluminium and glass
            installations are built to custom site measurements. Formal quotations are prepared in
            Nepalese Rupees (NPR) and finalized after confirming dimensions and material choices.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#111111]">Site Measurement & Schedules</h2>
          <p className="text-sm text-[#52555A] leading-relaxed">
            Fabrication begins after measurement verification and approval of the quotation terms.
            Delivery and installation schedules depend on material availability and site readiness.
          </p>
        </section>
      </div>
    </main>
  );
}
