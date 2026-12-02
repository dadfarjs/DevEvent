import Event from "@/database/event.model";
import connectDB from "@/lib/mongoDB";
import { createEvent } from "@/services/event.service";

export const resolvers = {
  Query: {
    events: async () => {
      await connectDB();
      return Event.find({}).lean();
    },

    event: async (_: unknown, args: { slug: string }) => {
      await connectDB();
      return Event.findOne({ slug: args.slug }).lean();
    },

    eventById: async (_: unknown, args: { id: string }) => {
      await connectDB();
      return Event.findById(args.id).lean();
    },
  },

  Mutation: {
    createEvent: async (
      _: unknown,
      { input }: { input: Record<string, unknown> & { imageUrl: string } },
    ) => {
      return createEvent({
        data: input,
        imageUrl: input.imageUrl,
      });
    },

    updateEvent: async (
      _: unknown,
      args: { id: string; title: string; description?: string; tags: string[] },
    ) => {
      await connectDB();

      const { id, ...rest } = args;
      return Event.findByIdAndUpdate(args.id, rest, {
        new: true,
        runValidators: true,
      }).lean();
    },

    deleteEvent: async (_: unknown, args: { id: string }) => {
      await connectDB();

      const deletedEvent = await Event.findByIdAndDelete(args.id);

      return Boolean(deletedEvent);
    },
  },

  Event: {
    id: (event: { _id: any }) => event._id.toString(),
  },
};
