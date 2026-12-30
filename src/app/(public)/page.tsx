import {
  getActiveCategories,
  getApprovedTestimonials,
  getFeaturedProducts,
  getFeaturedProjects,
  getPublicSettings,
  getPublishedServices,
} from "@/lib/queries";
import { HomePageClient } from "@/components/public/HomePageClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, services, categories, featuredProducts, featuredProjects, testimonials] =
    await Promise.all([
      getPublicSettings(),
      getPublishedServices(),
      getActiveCategories(),
      getFeaturedProducts(6),
      getFeaturedProjects(5),
      getApprovedTestimonials(),
    ]);

  return (
    <HomePageClient
      settings={settings}
      services={services}
      categories={categories}
      featuredProducts={featuredProducts}
      featuredProjects={featuredProjects}
      testimonials={testimonials}
    />
  );
}
