import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide category name"],
    unique: true,
  },
});

export default mongoose.model("Categories", CategorySchema);
