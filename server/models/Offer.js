import mongoose from "mongoose";

const OfferSchema = new mongoose.Schema({
  note: {
    type: String,
  },
  salary: {
    type: Number,
  },
  jobType: {
    type: String,
    enum: ["task", "day", "hour"],
    default: "task",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  applicant: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: true,
  },
  job: {
    type: mongoose.Schema.ObjectId,
    ref: "Job",
    required: true,
  },
});

export default mongoose.model("Offer", OfferSchema);
