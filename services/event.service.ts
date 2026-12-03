import Event from "@/database/event.model";
import connectDB from "@/lib/mongoDB";
import { v2 as cloudinary } from "cloudinary";

interface CreateEventInput {
  data: Record<string, unknown>;
  imageFile?: File;
  imageUrl?: string;
}

export async function createEvent({
  data,
  imageFile,
  imageUrl,
}: CreateEventInput) {
  await connectDB();

  let image = imageUrl;

  // Upload image to Cloudinary if a file is provided
  if (imageFile) {
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await new Promise<{ secure_url: string }>(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              resource_type: "image",
              folder: "DevEvent",
            },
            (error, result) => {
              if (error) return reject(error);

              if (!result) {
                return reject(new Error("Cloudinary upload failed"));
              }

              resolve(result);
            },
          )
          .end(buffer);
      },
    );

    image = uploadResult.secure_url;
  }

  if (!image) {
    throw new Error("Image is required");
  }

  const createdEvent = await Event.create({
    ...data,
    image,
  });

  return createdEvent;
}
