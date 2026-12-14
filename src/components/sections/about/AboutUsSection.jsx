import Link from "next/link";


function AboutUsSection() {
  return (
    <div className="w-full h-full py-20 min-h- screen relative">
      <div className="absolute left-0 bottom-0 z-0 bg-theme-500 w-full h-full clip max-md:hidden"></div>
      <div className="mx-auto max-w-[85rem] relative z-10 px-4">
        <div className="w-full h-full glassEffec p-10">
          <div className=" text-center">
            <p data-aos="fade-up" className="text-lg">About TSSR</p>
            <h2 data-aos="fade-up" className="text-3xl text-gray-800 font-bold lg:text-4xl dark:text-white">
              Best Education Franchise Provider.
            </h2>
            <p data-aos="fade-up" className="mt-3 text-gray-800 dark:text-neutral-400">
              Technical Study and Skill Research (TSSR) Council is Providing
              Franchise to institutions which conduct short term courses and
              skilled training courses in Technical and other disciplines. We
              have franchise to more than 1400+ courses and the students who
              complete the training in the institute which have our franchise
              will receive iso and other authorities recognized certificates.
              <br />
              <br />
              TSSR Council is a pioneering force in education franchising across
              India. With our registered office in New Delhi and central
              administrative hub in Calicut, Kerala, TSSR Council has rapidly
              grown into one of India&apos;s fastest-growing education franchise
              organizations. TSSR Council offers over 1400+ certified courses
              spanning a diverse range of disciplines, ensuring that students
              receive ISO and other internationally recognized certifications
              upon completion. Our network boasts more than 1000+ Authorized
              Training Centers, strategically located across Kerala and in 22+
              states throughout India and abroad. Our paramedical courses are
              affiliated with esteemed bodies like the Delhi State Government
              Paramedical Council and Lal Bahadur Shastri Paramedical Council,
              Uttar Pradesh. Similarly, our psychological counseling courses are
              accredited by the Center for Psychological Training and Research
              and CIMR. Additionally, TSSR Council is proudly listed by COBSE,
              further attesting to our commitment to quality education. Join us
              at TSSR Council, where we empower institutions to deliver
              exceptional educational experiences and prepare students for a
              successful future in their chosen fields. Discover why we are
              recognized as a leading global talent development organization,
              dedicated to shaping the next generation of skilled professionals.
              Established to elevate skill development and technical education,
              TSSR Council is a statutory body established or registered under
              the Government of India (Reg No. 111/04/ VOL.16/20 - ITA 1882) and
              conducts courses and issues certificates by the order of the
              Supreme Court (AIR 1993 SC 2018). Our paramedical courses are
              recognized as equivalent to those of the Delhi State Government
              Paramedical Council (Order No. DSGPC/TSSR/359/2023) and the Lal
              Bahadur Shastri Paramedical Council, Uttar Pradesh (Order No.
              LBSPC/141/2023).
              <br />
              <br />
              {/* TSCC wording from TSSR Council's own FAQ document (audit #6: About Us never mentioned TSCC). */}
              TSCC – TSSR Skill Certification Council is a division of TSSR
              Council. TSCC conducts skill testing and certification
              assessments, so that people who learned a skill outside a formal
              classroom can get certified.{" "}
              <Link href="/tscc" className="underline hover:text-theme-600">
                Learn more about TSCC
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUsSection;
