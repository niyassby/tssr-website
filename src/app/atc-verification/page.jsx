import CenterVerificationView from "@/features/verification/CenterVerificationView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Authorized Study Centre Verification",
  description: "Verify whether a study centre is an active TSSR Council Authorized Training Centre using its ATC code.",
  path: "/atc-verification",
  keywords: ["TSSR ATC verification", "authorized study centre verification"],
});

export default function AtcVerificationPage() {
  return <CenterVerificationView />;
}
