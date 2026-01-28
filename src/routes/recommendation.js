import express from "express";
import { pool } from "../db.js";

const router = express.Router();

//GET RECOMMENDED EVENTS
router.get("/recommendations/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    //Get user's booked event locations
    const bookedLocationsResult = await pool.query(
      `
      SELECT DISTINCT e.location
      FROM booked_events b
      JOIN events e ON b.event_id = e.id
      WHERE b.user_id = $1
      `,
      [userId]
    );

    if (bookedLocationsResult.rows.length === 0) {
      return res.json([]); // No history no recommendations
    }

    const locations = bookedLocationsResult.rows.map(row => row.location);

    //Fetch upcoming events from same locations
    const recommendedEvents = await pool.query(
      `
      SELECT *
      FROM events
      WHERE location = ANY($1)
        AND event_date >= CURRENT_DATE
        AND id NOT IN (
          SELECT event_id FROM bookings WHERE user_id = $2
        )
      ORDER BY event_date ASC
      LIMIT 5
      `,
      [locations, userId]
    );

    res.json(recommendedEvents.rows);

  } catch (error) {
    console.error("RECOMMENDATION ERROR:", error);
    res.status(500).json({ error: "Failed to fetch recommendations" });
  }
});

export default router;
