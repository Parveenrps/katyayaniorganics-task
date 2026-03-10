import { connectDB } from "../../../lib/db";
import { requireAuth } from "../../../lib/auth";
import Task from "../../../models/Task";

export default async function handler(req, res) {
  if (req.method !== "PUT") return res.status(405).json({ message: "Method not allowed" });

  let decoded;
  try {
    decoded = requireAuth(req);
  } catch {
    return res.status(401).json({ message: "Unauthorized" });
  }

  await connectDB();

  try {
    const { id } = req.query;
    const task = await Task.findOne({ _id: id, userId: decoded.userId });
    if (!task) return res.status(404).json({ message: "Task not found" });

    task.status = task.status === "Pending" ? "Completed" : "Pending";
    await task.save();

    return res.status(200).json({ task });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
}