import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  fname: {
    type: String,
    required: [true, "Please provide first name"],
  },
  lname: {
    type: String,
  },
  email: {
    type: String,
    unique: true,
    required: [true, "Please provide email"],
  },
  password: {
    type: String,
  },
  googleId: {
    type: String,
  },
  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user",
  },
  status: {
    type: String,
    enum: ["active", "blocked"],
    default: "active",
  },
  profilePic: {
    type: String,
  },
  coverPic: {
    type: String,
  },
  joined: {
    type: Date,
    default: () => new Date().toISOString(),
  },
  about: {
    type: String,
  },
  jobTitle: {
    type: String,
  },
  ratings: {
    employer: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    employee: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
    overall: {
      average: { type: Number, default: 0 },
      count: { type: Number, default: 0 },
    },
  },
});

UserSchema.index(
  { fname: "text", lname: "text", jobTitle: "text" },
  { weights: { fname: 5, lname: 5, jobTitle: 3 } }
);

export default mongoose.model("User", UserSchema);
