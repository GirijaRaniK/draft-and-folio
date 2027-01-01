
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

// Customer Login API
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({
        status: "error",
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Find customer in database
    const result = await pool.query(
      `SELECT id, full_name, email, mobile_no, password_hash
       FROM users
       WHERE email = $1`,
      [normalizedEmail]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password.",
      });
    }

    const user = result.rows[0];

    // Verify password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password_hash
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password.",
      });
    }

    // Successful login
    return res.status(200).json({
      status: "success",
      message: "Login successful!",
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        mobile_no: user.mobile_no,
      },
    });

  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      status: "error",
      message: "Login failed. Please try again.",
    });
  }
});

export default router;
