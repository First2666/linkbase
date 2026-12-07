import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const linkSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100,
    },
    url: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2048,
    },
    order: {
      type: Number,
      required: true,
      default: 0,
    },
  },
  {
    strict: true,
    timestamps: true,
  }
);

linkSchema.index({ userId: 1, order: 1 });

export type LinkDocument = InferSchemaType<typeof linkSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const LinkModel: Model<LinkDocument> =
  (mongoose.models.Link as Model<LinkDocument> | undefined) ??
  mongoose.model<LinkDocument>("Link", linkSchema);
