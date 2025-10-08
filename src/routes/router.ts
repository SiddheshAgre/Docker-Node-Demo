import { Router } from "express";

const router = Router();

// Default route
router.get("/", (req, res) => {
  res.json({ message: "Hello from Docker v3 🎉" });
});

// Health check route (intentionally throws error to test ECS health checks)
router.get("/health", (req, res) => {
  throw new Error("Internal Server Error");
  // (Unreachable after throw)
  // res.status(200).json({ message: "Everything is good here 👀" });
});

export default router;
