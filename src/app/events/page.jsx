import EventsView from "@/features/events/EventsView";
import JsonLd from "@/components/seo/JsonLd";
import { fetchActiveEvents } from "@/lib/api/server";
import { breadcrumbJsonLd, buildMetadata, eventJsonLd } from "@/lib/seo";

export const revalidate = 120;

export const metadata = buildMetadata({
  title: "Upcoming Events",
  description: "Discover and register for the latest TSSR Council events, workshops, seminars and activities.",
  path: "/events",
  keywords: ["TSSR events", "TSSR workshop registration"],
});

export default async function EventsPage() {
  const initialData = await fetchActiveEvents();
  const events = initialData?.data ?? [];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Events", path: "/events" }])} />
      {events.map((e) => (
        <JsonLd key={e._id} data={eventJsonLd(e, `/events/${e._id}`)} />
      ))}
      <EventsView initialData={initialData} />
    </>
  );
}
