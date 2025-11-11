const express = require("express");
const path = require("path");
const apiRoutes = require("./routes/api");

const app = express();
app.use(express.json());

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "../public")));

// Health check
app.get("/health", (_req, res) => {
    res.json({ ok: true });
});

// API routes
app.use("/api", apiRoutes);

// Serve index.html for root path
app.get("/", (_req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

// 404
app.use((_req, res) => {
    res.status(404).json({ success: false, error: "Not Found" });
});

module.exports = app;
