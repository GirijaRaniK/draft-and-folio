import express from "express";

const router = express.Router();

// Test authentication route
router.get("/test", (req, res) => {
  res.json({
    status: "success",
    message: "Authentication routes are working!",
  });
});

export default router;