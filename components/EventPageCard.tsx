import { Suspense } from "react";
import EventCard from "./EventCard";
import { IEvent } from "@/database/event.model";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

const EventPageCard = async () => {
  const response = await fetch(`${BASE_URL}/api/events`, { cache: "no-store" });
  const { events } = await response.json();
  return (
    <div className="mt-20 space-y-7">
      <h3>Featured Events</h3>
      <ul className="events">
        <Suspense fallback={<div>Loading...</div>}>
          {events && events.length > 0 ? (
            events.map((event: IEvent) => (
              <li key={event.slug} className="event-card">
                <EventCard {...event} />
              </li>
            ))
          ) : (
            <p className="text-center">No events available.</p>
          )}
        </Suspense>
      </ul>
    </div>
  );
};

export default EventPageCard;
