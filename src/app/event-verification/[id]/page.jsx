import EventRecordView from "@/features/events/EventRecordView";
import { buildMetadata } from "@/lib/seo";

// Staff-only page opened by scanning the QR code on an event slip — keep it out of search engines.
export const metadata = buildMetadata({ title: "Event Registration Record", path: "/event-verification", noIndex: true });

export default async function EventRecordPage({ params }) {
  const { id } = await params;
  return <EventRecordView id={id} />;
}
