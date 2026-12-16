import PageHeader from "@/components/layout/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { Location01Icon } from "@/components/icons/hugeicons";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

// Audit #15: the list mixed states with a UT capital ("New Delhi") and a city ("Hyderabad").
// Now states and union territories only: New Delhi → Delhi, Hyderabad → Telangana.
const state = ["Tamil Nadu", "Karnataka", "Maharashtra", "Goa", "Uttar Pradesh", "Bihar", "Delhi", "Telangana"];

export const metadata = buildMetadata({
  title: "State Franchise",
  description: `TSSR Council state franchise opportunities in ${state.join(", ")}.`,
  path: "/state-franchise",
});

export default function StateFranchisePage() {
  return (
    <div className="w-full ">
      <JsonLd data={breadcrumbJsonLd([{ name: "State Franchise", path: "/state-franchise" }])} />
      <PageHeader title="State Franchise" subtitle="Get Franchise for starting a course at low investment to provide quality education." />
      <div className="max-w-[85rem] py-20 mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {state.map((item, index) => (
          <div data-aos="fade-up" className="flex flex-col border min-h-40 hover:shadow-lg transition-all group border-gray-200 rounded-lg p-4 items-center justify-center gap-2" key={index}>
            <Location01Icon strokeWidth={2} className="text-emerald-600" size={30} aria-hidden />
            <h2 className="text-2xl font-bold group-hover:text-theme-500">{item}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
