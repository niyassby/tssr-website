import HallTicketView from "@/features/hall-ticket/HallTicketView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Download Hall Ticket",
  description: "Download your TSSR Council examination hall ticket using your register number and date of birth.",
  path: "/hall-ticket",
  keywords: ["TSSR hall ticket", "TSSR admit card download"],
});

export default function HallTicketPage() {
  return <HallTicketView />;
}
