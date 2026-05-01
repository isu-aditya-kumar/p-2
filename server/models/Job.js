import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide job title"],
  },
  location: {
    type: String,
    required: [true, "Please provide location"],
  },
  locationName: {
    type: String,
    required: [true, "Please provide location name"],
  },
  salary: {
    type: Number,
  },
  jobType: {
    type: String,
    enum: ["task", "day", "hour"],
    default: "task",
  },
  description: {
    type: String,
    required: [true, "Please provide job description"],
  },
  status: {
    type: String,
    enum: ["open", "closed", "in-progress"],
    default: "open",
  },
  postedBy: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  longitutes: {
    type: Number,
  },
  latitudes: {
    type: Number,
  },
  isNegotiable: {
    type: Boolean,
    default: false,
  },
  acceptedOffer: {
    type: mongoose.Schema.ObjectId,
    ref: "Offer",
    default: null,
  },
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: "Categories" }],
  images: [{ type: String }],
  offers: [{ type: mongoose.Schema.Types.ObjectId, ref: "Offer" }],
  employeeReview: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Review",
    default: null,
  },
  employerReview: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Review",
    default: null,
  },
});

JobSchema.index(
  { title: "text", description: "text", locationName: "text" },
  { weights: { title: 10, description: 5, locationName: 3 } }
);

export default mongoose.model("Job", JobSchema);
