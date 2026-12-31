
import express from "express";
import bcrypt from "bcryptjs";
import pool from "../src/db.js"

const router = express.Router();

// Customer Registration API
router.post("/register", async (req, res) => {
  try {
    const { full_name, email, mobile_no, password } = req.body;

    // Validate required fields
    if (!full_name || !email || !mobile_no || !password) {
      return res.status(400).json({
        status: "error",
        message: "All fields are required.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        status: "error",
        message: "Password must contain at least 8 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Hash password before storing it
    const passwordHash = await bcrypt.hash(password, 12);

    // Insert customer into Neon database
    const result = await pool.query(
      `INSERT INTO users
       (full_name, email, mobile_no, password_hash)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name, email, mobile_no, created_at`,
      [
        full_name.trim(),
        normalizedEmail,
        mobile_no.trim(),
        passwordHash,
      ]
    );

    return res.status(201).json({
      status: "success",
      message: "Registration successful!",
      user: result.rows[0],
    });

  } catch (error) {
    console.error("Registration error:", error);

    if (error.code === "23505") {
      return res.status(409).json({
        status: "error",
        message: "Email or mobile number is already registered.",
      });
    }

    return res.status(500).json({
      status: "error",
      message: "Registration failed. Please try again.",
    });
  }
});

export default router;
