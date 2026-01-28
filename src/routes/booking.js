import express from "express";
import { pool } from "../db.js";
import axios from "axios";

const router = express.Router();

// ---------------- BOOK EVENT ----------------
router.post("/", async (req, res) => {
  try {
    const { user_id, event_id, quantity } = req.body;

    // Validation
    if (!user_id || !event_id || !quantity) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields"
      });
    }

    // Get event details
    const eventResult = await pool.query(
      "SELECT available_slots, ticket_price FROM events WHERE id = $1",
      [event_id]
    );

    if (eventResult.rows.length === 0) {
      return res.status(404).json({ success: false, error: "Event not found" });
    }

    const { available_slots, ticket_price } = eventResult.rows[0];

    if (quantity > available_slots) {
      return res.status(400).json({
        success: false,
        error: "Not enough slots available"
      });
    }

    const total_price = quantity * ticket_price;

    // Insert booking
    const bookingResult = await pool.query(
      `INSERT INTO booked_events (user_id, event_id, quantity, total_price)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [user_id, event_id, quantity, total_price]
    );

    // Get user email
    const userResult = await pool.query(
      "SELECT email FROM users WHERE id = $1",
      [user_id]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    const userEmail = userResult.rows[0].email;

    // ----------- SEND EMAIL VIA N8N -----------
    await axios.post(
      "https://shanzaa.app.n8n.cloud/webhook/booking-confirmation",
      {
        email: userEmail,
        event_id: event_id,
        quantity: quantity,
        total_price: total_price
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
    // -----------------------------------------

    // Update available slots
    await pool.query(
      "UPDATE events SET available_slots = available_slots - $1 WHERE id = $2",
      [quantity, event_id]
    );

    return res.status(200).json({
      success: true,
      message: "Booking successful & email sent",
      booking: bookingResult.rows[0]
    });

  } catch (error) {
    console.error("BOOKING ERROR:", error);
    return res.status(500).json({
      success: false,
      error: "Internal server error"
    });
  }
});

export default router;