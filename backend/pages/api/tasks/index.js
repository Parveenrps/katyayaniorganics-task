import { connectDB } from "../../../lib/db";
import { requireAuth } from "../../../lib/auth";
import Task from "../../../models/Task";

export default async function handler(req, res) {
  let decoded;
  try {
    decoded = requireAuth(req);
  } catch {
    return res.status(401).json({ message: "Unauthorized" });
  }

  await connectDB();

  if (req.method === "GET") {
    try {
      const tasks = await Task.find({ userId: decoded.userId }).sort({ createdAt: -1 });
      return res.status(200).json({ tasks });
    } catch (err) {
      return res.status(500).json({ message: "Server error" });
    }
  }

  if (req.method === "POST") {
    try {
      const { title, description } = req.body;
      if (!title) return res.status(400).json({ message: "Title is required" });

      const task = await Task.create({ title, description, userId: decoded.userId });
      return res.status(201).json({ task });
    } catch (err) {
      return res.status(500).json({ message: "Server error" });
    }
  }

  return res.status(405).json({ message: "Method not allowed" });
}