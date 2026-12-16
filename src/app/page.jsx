import Hero from "@/components/sections/home/Hero";
import Service from "@/components/sections/home/Service";
import Course from "@/components/sections/home/Course";
import About from "@/components/sections/home/About";
import AboutTscc from "@/components/sections/home/AboutTscc";
import GallerySection from "@/components/sections/home/GallerySection";
import AchieveSection from "@/components/sections/home/AchieveSection";
import Logos from "@/components/sections/home/Logos";
import { images } from "@/lib/constants/assets";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/constants/site";

export const metadata = {
  ...buildMetadata({ path: "/", description: siteConfig.description }),
  // Home uses the root layout's default (non-templated) title.
  title: { absolute: `${siteConfig.name} | Technical Study and Skill Research Council` },
};

export default function HomePage() {
  return (
    <>
      <div style={{ backgroundImage: `url(${images.heroBg})` }} className="w-full h-screen overflow-hidden bg-no-repeat md:bg-center bg-cover">
        <Hero />
      </div>
      <Logos />
      <Service />
      <Course />
      <About />
      <AboutTscc />
      <GallerySection />
      <AchieveSection />
    </>
  );
}
