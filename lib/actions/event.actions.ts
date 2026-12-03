"use server";

import Event from "@/database/event.model";
import connectDB from "@/lib/mongoDB";

export const getSimilarEventsBySlug = async (slug: string) => {
  try {
    await connectDB();
    const event = await Event.findOne({ slug });

    const similarEvents = await Event.findOne({
      _id: { $ne: event._id },
      tags: { $in: event.tags },
    }).lean();

    const serializedEvent = {
      ...similarEvents,
      _id: similarEvents._id.toString(),
    };
    return [serializedEvent];
  } catch {
    return [];
  }
};
