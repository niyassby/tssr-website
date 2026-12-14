"use client";

import Tilt from "react-parallax-tilt";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { images } from "@/lib/constants/assets";

export default function TsccHero() {
  const router = useRouter();
  return (
    <div style={{ backgroundImage: `url(${images.heroBg})` }} className="w-full h-screen overflow-hidden  bg-no-repeat md:bg-center bg-cover">
      <div className="w-full h-full">
        <div className="max-w-[85rem] h-full mx-auto px-4 grid md:grid-cols-2 max-md:grid-rows-2 gap-3">
          <div className="w-full h-full flex flex-col gap-3  md:justify-center order-2 md:order-1">
            <h1 data-aos="fade-up" className="text-3xl xl:text-6xl font-bold max-md:mt-3">
              India&apos;s Leading &amp; Largest Certification Body
            </h1>
            <p data-aos-delay="50" data-aos="fade-up" className="md:text-lg leading-6 max-w-md text-neutral-600">
              Take the test of efficiency to learn aptitudes required by a genius and prove you are
            </p>
            <div data-aos-delay="100" data-aos="fade-up" className="mt-5 inline-flex  gap-2 ">
              <Link href="/contact" className="py-3 px-4 text-white font-medium  bg-[#003185]">Get Admission</Link>
              <button onClick={() => router.push("/certificate-verification")} className="py-3 px-4 text-white font-medium  bg-amber-500">
                Verify Certificate
              </button>
            </div>
          </div>
          <div className="w-full h-full flex md:items-center max-md:items-end justify-center  order-1 md:order-2 ">
            <Tilt className="w-full " perspective={700} glareEnable={false} scale={1.02} trackOnWindow={true}>
              <img className="w-full aspect-square max-w-xl max-[1450px]:max-w-[500px] mt-8 max-md:w-72" src={images.brand.tscc} alt="TSCC – TSSR Skill Certification Council emblem" fetchPriority="high" />
            </Tilt>
          </div>
        </div>
      </div>
    </div>
  );
}
