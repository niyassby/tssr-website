import ResultView from "@/features/result/ResultView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Check Result",
  description: "Check your TSSR Council examination result online with your register number and date of birth.",
  path: "/check-result",
  keywords: ["TSSR result", "TSSR exam result"],
});

export default function CheckResultPage() {
  return <ResultView />;
}
