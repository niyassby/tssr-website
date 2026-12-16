import Course, { courseList } from "@/components/sections/home/Course";
import PageHeader from "@/components/layout/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, buildMetadata, courseListJsonLd } from "@/lib/seo";

const toTitle = (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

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
      <JsonLd data={courseListJsonLd(courseList.map((c) => ({ name: toTitle(c.title), description: c.description })), "/course")} />
      <PageHeader title="TSSR Courses" subtitle="1400+ skill development, technical, paramedical and management programmes." />
      <Course />
    </div>
  );
}
