import Course from "@/components/sections/home/Course";
import PageHeader from "@/components/layout/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Courses",
  description:
    "Explore TSSR Council courses: Teachers Training, Human Resources, Paramedical & Health, Skill Development, Ayurveda and Management – 1400+ ISO certified programmes.",
  path: "/course",
  keywords: ["TSSR courses", "teachers training course", "paramedical courses Kerala", "ayurveda courses"],
});

export default function CoursePage() {
  return (
    <div>
      <JsonLd data={breadcrumbJsonLd([{ name: "Courses", path: "/course" }])} />
      <PageHeader title="Archives: Courses" subtitle="Get Franchise for starting a course at low investment to provide quality education." />
      <Course />
    </div>
  );
}
