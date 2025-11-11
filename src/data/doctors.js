// Sample in-memory doctor dataset with available slots (ISO strings).
// In a real system this would live in a DB.
const doctors = [
    {
        id: "d1",
        name: "Dr. Asha Menon",
        specialization: "cardiology",
        mode: ["online", "offline"],
        availableSlots: [
            "2025-11-12T10:00:00.000Z",
            "2025-11-12T10:30:00.000Z",
            "2025-11-12T11:00:00.000Z"
        ]
    },
    {
        id: "d2",
        name: "Dr. Karthik Rao",
        specialization: "dermatology",
        mode: ["online"],
        availableSlots: [
            "2025-11-12T09:00:00.000Z",
            "2025-11-12T09:30:00.000Z"
        ]
    },
    {
        id: "d3",
        name: "Dr. Meera Shah",
        specialization: "cardiology",
        mode: ["offline"],
        availableSlots: [
            "2025-11-12T13:00:00.000Z"
        ]
    }
];

module.exports = { doctors };
