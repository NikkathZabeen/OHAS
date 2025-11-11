const express = require("express");
const router = express.Router();
const { getDoctors, bookAppointment } = require("../services/bookingServices");

/**
 * GET /api/getDoctors?specialization=cardiology
 * Returns doctors (optionally filtered) with available slots.
 */
router.get("/getDoctors", (req, res) => {
    const { specialization } = req.query;
    const data = getDoctors({ specialization });
    res.status(200).json({
        success: true,
        count: data.length,
        data
    });
});

/**
 * POST /api/bookAppointment
 * Body: { patientId, doctorId, slot (ISO string) }
 */
router.post("/bookAppointment", (req, res) => {
    try {
        const booking = bookAppointment(req.body || {});
        res.status(201).json({ success: true, data: booking });
    } catch (e) {
        res.status(e.status || 500).json({
            success: false,
            error: e.message || "Unknown error"
        });
    }
});

module.exports = router;
