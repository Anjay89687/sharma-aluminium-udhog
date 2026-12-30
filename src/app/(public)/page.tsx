import {
  getApprovedTestimonials,
  getFeaturedProducts,
  getFeaturedProjects,
  getPublicSettings,
  getPublishedServices,
} from "@/lib/queries";
import { HomePageClient } from "@/components/public/HomePageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, services, featuredProducts, featuredProjects, testimonials] =
    await Promise.all([
      getPublicSettings(),
      getPublishedServices(),
      getFeaturedProducts(6),
      getFeaturedProjects(4),
      getApprovedTestimonials(),
    ]);

  return (
    <HomePageClient
      settings={settings}
      services={services}
      featuredProducts={featuredProducts}
      featuredProjects={featuredProjects}
      testimonials={testimonials}
    />
  );
}
