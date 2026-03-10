import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 120 },
    description: { type: String, trim: true, default: "" },
    status: { type: String, enum: ["Pending", "Completed"], default: "Pending" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

TaskSchema.index({ userId: 1 });

export default mongoose.models.Task || mongoose.model("Task", TaskSchema);