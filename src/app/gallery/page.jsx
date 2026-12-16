import PageHeader from "@/components/layout/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import GalleryView from "@/features/gallery/GalleryView";
import { fetchGalleryPosts } from "@/lib/api/server";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

// Re-generate the statically rendered gallery at most every 5 minutes (ISR).
export const revalidate = 300;

export const metadata = buildMetadata({
  title: "Gallery",
  description: "Photos from TSSR Council events, convocations, training programmes and Authorized Training Centres.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const initialData = await fetchGalleryPosts();
  return (
    <div className="w-full ">
      <JsonLd data={breadcrumbJsonLd([{ name: "Gallery", path: "/gallery" }])} />
      <PageHeader title="GALLERY" subtitle="Get Franchise for starting a course at low investment to provide quality education." />
      <GalleryView initialData={initialData} />
    </div>
  );
}
