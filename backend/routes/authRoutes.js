
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../src/db.js";

const router = express.Router();

// Customer Registration API
router.post("/register", async (req, res) => {
  try {
    const { full_name, email, mobile_no, password } = req.body;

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
    const passwordHash = await bcrypt.hash(password, 12);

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

    if (!email || !password) {
      return res.status(400).json({
        status: "error",
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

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

    // Create JWT token
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    // Store JWT in HTTP-only cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });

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

// Check whether customer is logged in
router.get("/me", async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        status: "error",
        message: "Please login to continue.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const result = await pool.query(
      `SELECT id, full_name, email, mobile_no
       FROM users
       WHERE id = $1`,
      [decoded.userId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        status: "error",
        message: "User account not found.",
      });
    }

    return res.status(200).json({
      status: "success",
      loggedIn: true,
      user: result.rows[0],
    });

  } catch (error) {
    return res.status(401).json({
      status: "error",
      message: "Session expired. Please login again.",
    });
  }
});

// Customer Logout API
router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite:
      process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    status: "success",
    message: "Logged out successfully.",
  });
});

export default router;
