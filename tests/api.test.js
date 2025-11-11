const request = require("supertest");
const app = require("../src/app");
const { resetTestState, _internal } = require("../src/services/bookingServices");

describe("DSB API: /api/getDoctors & /api/bookAppointment", () => {
    beforeEach(() => {
        resetTestState();
    });

    test("GET /api/getDoctors returns all doctors", async () => {
        const res = await request(app).get("/api/getDoctors");
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(Array.isArray(res.body.data)).toBe(true);
        expect(res.body.count).toBe(res.body.data.length);
        // quick shape checks
        const doc = res.body.data[0];
        expect(doc).toHaveProperty("id");
        expect(doc).toHaveProperty("name");
        expect(doc).toHaveProperty("specialization");
        expect(doc).toHaveProperty("availableSlots");
        expect(Array.isArray(doc.availableSlots)).toBe(true);
    });

    test("GET /api/getDoctors filters by specialization", async () => {
        const res = await request(app).get("/api/getDoctors?specialization=cardiology");
        expect(res.status).toBe(200);
        expect(res.body.success).toBe(true);
        expect(res.body.data.every(d => d.specialization === "cardiology")).toBe(true);
    });

    test("POST /api/bookAppointment successfully books an available slot", async () => {
        // pick an existing doctor and slot
        const doc = _internal.doctors.find(d => d.availableSlots.length > 0);
        const slot = doc.availableSlots[0];

        const res = await request(app)
            .post("/api/bookAppointment")
            .send({
                patientId: "p123",
                doctorId: doc.id,
                slot
            });

        expect(res.status).toBe(201);
        expect(res.body.success).toBe(true);
        expect(res.body.data).toMatchObject({
            patientId: "p123",
            doctorId: doc.id,
            slot,
            status: "CONFIRMED"
        });

        // slot should be removed from availability
        const stillAvailable = _internal.doctors
            .find(d => d.id === doc.id)
            .availableSlots.includes(slot);
        expect(stillAvailable).toBe(false);
    });

    test("POST /api/bookAppointment fails when missing fields", async () => {
        const res = await request(app)
            .post("/api/bookAppointment")
            .send({ doctorId: "d1" }); // missing patientId & slot
        expect(res.status).toBe(400);
        expect(res.body.success).toBe(false);
    });

    test("POST /api/bookAppointment rejects invalid ISO datetime", async () => {
        const res = await request(app)
            .post("/api/bookAppointment")
            .send({ patientId: "p1", doctorId: "d1", slot: "not-a-date" });
        expect(res.status).toBe(400);
        expect(res.body.error).toMatch(/Invalid slot/i);
    });

    test("POST /api/bookAppointment rejects non-existent doctor", async () => {
        const res = await request(app)
            .post("/api/bookAppointment")
            .send({
                patientId: "p1",
                doctorId: "nope",
                slot: "2025-11-12T10:00:00.000Z"
            });
        expect(res.status).toBe(404);
        expect(res.body.error).toMatch(/Doctor not found/i);
    });

    test("POST /api/bookAppointment rejects already-booked slot", async () => {
        const doc = _internal.doctors.find(d => d.availableSlots.length > 0);
        const slot = doc.availableSlots[0];

        // First booking
        const first = await request(app)
            .post("/api/bookAppointment")
            .send({ patientId: "p1", doctorId: doc.id, slot });
        expect(first.status).toBe(201);

        // Second booking same slot => 409
        const second = await request(app)
            .post("/api/bookAppointment")
            .send({ patientId: "p2", doctorId: doc.id, slot });
        expect(second.status).toBe(409);
        expect(second.body.error).toMatch(/Slot not available/i);
    });
});
