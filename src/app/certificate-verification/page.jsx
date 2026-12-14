import CertificateVerificationView from "@/features/verification/CertificateVerificationView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Certificate Verification",
  description: "Verify the authenticity of a TSSR Council certificate online using the student's register number.",
  path: "/certificate-verification",
  keywords: ["TSSR certificate verification", "verify TSSR certificate"],
});

export default function CertificateVerificationPage() {
  return <CertificateVerificationView />;
}
