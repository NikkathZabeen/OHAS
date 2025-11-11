const { v4: uuid } = require("uuid");
const { doctors } = require("../data/doctors");

// In-memory bookings store
const bookings = [];

/**
 * Filter doctors by specialization (optional).
 */
function getDoctors({ specialization }) {
    let list = doctors;
    if (specialization) {
        list = list.filter(
            d => d.specialization.toLowerCase() === specialization.toLowerCase()
        );
    }
    // Do not expose internal arrays by reference
    return list.map(d => ({
        id: d.id,
        name: d.name,
        specialization: d.specialization,
        mode: d.mode,
        availableSlots: [...d.availableSlots]
    }));
}

/**
 * Book an appointment if the doctor and slot are valid and available.
 * Removes slot from doctor's availability on success.
 */
function bookAppointment({ patientId, doctorId, slot }) {
    if (!patientId || !doctorId || !slot) {
        const err = new Error("Missing required fields: patientId, doctorId, slot");
        err.status = 400;
        throw err;
    }

    const doctor = doctors.find(d => d.id === doctorId);
    if (!doctor) {
        const err = new Error("Doctor not found");
        err.status = 404;
        throw err;
    }

    // Basic ISO date validation
    const slotDate = new Date(slot);
    if (Number.isNaN(slotDate.getTime())) {
        const err = new Error("Invalid slot datetime (must be ISO 8601)");
        err.status = 400;
        throw err;
    }

    // Check availability
    const slotIndex = doctor.availableSlots.findIndex(s => s === slot);
    if (slotIndex === -1) {
        const err = new Error("Slot not available");
        err.status = 409; // conflict
        throw err;
    }

    // "Book" it
    doctor.availableSlots.splice(slotIndex, 1);
    const appointmentId = uuid();
    const booking = {
        id: appointmentId,
        patientId,
        doctorId,
        slot: slotDate.toISOString(),
        status: "CONFIRMED",
        createdAt: new Date().toISOString()
    };
    bookings.push(booking);

    return booking;
}

function resetTestState() {
    // Helper for tests: reset doctors and bookings to original state
    const { doctors: seed } = require("../data/doctors");
    // Restore seed slots (hard reset by reloading module is overkill; we’ll copy them)
    const map = new Map(seed.map(d => [d.id, d.availableSlots]));
    doctors.forEach(d => {
        d.availableSlots = [...(map.get(d.id) || [])];
    });
    bookings.length = 0;
}

module.exports = {
    getDoctors,
    bookAppointment,
    resetTestState,
    _internal: { bookings, doctors } // exposed only for tests/debug
};
