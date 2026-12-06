import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    handle: {
      type: String,
      lowercase: true,
      trim: true,
      default: undefined,
    },
  },
  {
    strict: true,
    timestamps: true,
  }
);

// Partial unique index allows multiple newly registered users without a handle
// until they claim one in the onboarding flow.
userSchema.index(
  { handle: 1 },
  {
    unique: true,
    partialFilterExpression: { handle: { $type: "string" } },
  }
);

export type UserDocument = InferSchemaType<typeof userSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const User: Model<UserDocument> =
  (mongoose.models.User as Model<UserDocument> | undefined) ??
  mongoose.model<UserDocument>("User", userSchema);
