import EventDetailsView from "@/features/events/EventDetailsView";
import JsonLd from "@/components/seo/JsonLd";
import { fetchActiveEvents } from "@/lib/api/server";
import { breadcrumbJsonLd, buildMetadata, eventJsonLd } from "@/lib/seo";

export const revalidate = 120;

function findEvent(data, id) {
  return data?.data?.find((e) => e._id === id || e.id === id) ?? null;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const event = findEvent(await fetchActiveEvents(), id);
  if (!event) {
    return buildMetadata({ title: "Event", path: `/events/${id}`, noIndex: true });
  }
  const date = event.date
    ? new Date(event.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" })
    : "";
  return buildMetadata({
    title: event.eventName,
    description: [event.eventProgram, date && `on ${date}`, event.location && `at ${event.location}`, "Register online with TSSR Council."]
      .filter(Boolean)
      .join(" "),
    path: `/events/${id}`,
    image: event.image || undefined,
  });
}

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  const initialData = await fetchActiveEvents();
  const event = findEvent(initialData, id);
  return (
    <>
      {event && <JsonLd data={eventJsonLd(event, `/events/${id}`)} />}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Events", path: "/events" },
          ...(event ? [{ name: event.eventName, path: `/events/${id}` }] : []),
        ])}
      />
      <EventDetailsView id={id} initialData={initialData} />
    </>
  );
}
