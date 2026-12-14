import PageHeader from "@/components/layout/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { Download04Icon, GoogleDocIcon } from "@/components/icons/hugeicons";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { documents } from "@/lib/constants/assets";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

const categoryItemList = [
  { title: "Franchise Application Form", link: documents.franchiseApplicationForm },
  { title: "Franchise Terms and Condition", link: documents.franchiseTerms },
  // NOTE: the React app pointed "Franchise Proposal" at the same file as the application form.
  { title: "Franchise Proposal", link: documents.franchiseApplicationForm },
  { title: "Course List", link: documents.tssrCourses },
  { title: "Franchise Request Format", link: documents.franchiseRequest },
  { title: "TSSR Checklist", link: documents.checklist },
  { title: "Verification Format", link: documents.verificationFormat },
  { title: "Brochure", link: documents.brochure },
  { title: "TSSR Circular", link: documents.circular },
  { title: "Franchise Renewal Form", link: documents.franchiseRenewal },
  { title: "TSSR Refund Policy", link: documents.refundPolicy },
];

export const metadata = buildMetadata({
  title: "Downloads",
  description:
    "Download TSSR Council documents: franchise application form, terms and conditions, course list, checklist, verification format, brochure, circular, renewal form and refund policy.",
  path: "/downloads",
});

export default function DownloadPage() {
  return (
    <div className="w-full ">
      <JsonLd data={breadcrumbJsonLd([{ name: "Downloads", path: "/downloads" }])} />
      <PageHeader title="Downloads" subtitle="Get Franchise for starting a course at low investment to provide quality education." />
      <div className="max-w-[85rem] py-20 mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {categoryItemList.map((item, index) => (
          <Card className="shadow-none bg-white hover:bg-accent hover:shadow-xl transition-all duration-300" key={index}>
            <CardHeader>
              <CardTitle className="text-lg">
                <h2>{item.title}</h2>
              </CardTitle>
              <CardDescription>Click button for download and view docs</CardDescription>
            </CardHeader>
            <CardFooter className="flex w-full gap-2">
              {/* Buttons are rendered as the link itself (no <button> nested inside <a>). */}
              <Button asChild className="w-full">
                <a href={item.link} download className="w-full">
                  <Download04Icon /> Download{" "}
                </a>
              </Button>
              <Button asChild className="w-full" variant="outline">
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="w-full">
                  <GoogleDocIcon /> View{" "}
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
