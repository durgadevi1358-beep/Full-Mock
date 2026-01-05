import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true,
      minLength: [3, "name must have 3 characters"],
    },
    email: {
      type: String,
      required: [true, "email is required"],
      trim: true,
      minLength: [5, "Email must have 5 characters"],
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "password must be required"],
      trim: true,
      select: false,
    },
    verified: { type: Boolean, default: false },
    verificationCode: {
      type: String,
      select: false,
    },
    verificationCodeValidation: { type: Number, select: false },
    forgotPassCode: { type: String, select: false },
    forgotPassCodeValidation: { type: Number, select: false },
  },
  { timestamps: true }
);

const USER = mongoose.model("User", UserSchema);

export default USER;
