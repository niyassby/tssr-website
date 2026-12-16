import EventPasswordView from "@/features/events/EventPasswordView";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Event Staff Verification", path: "/event-verification", noIndex: true });

export default async function EventPasswordPage({ params }) {
  const { eventId } = await params;
  return <EventPasswordView eventId={eventId} />;
}
