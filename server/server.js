require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const uploadRoutes = require("./routes/uploadRoutes");

const app = express();

const clientDistPath = path.join(__dirname, "..", "client", "dist");
const uploadsPath = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadsPath)) {
    fs.mkdirSync(uploadsPath, { recursive: true });
}

app.use(cors({
    origin: process.env.CLIENT_ORIGIN || true,
}));
app.use(express.json());

// Serve uploaded models
app.use("/uploads", express.static(uploadsPath));

// API Routes
app.use("/api", uploadRoutes);

// Home Route
app.get("/", (req, res) => {
    if (fs.existsSync(path.join(clientDistPath, "index.html"))) {
        res.sendFile(path.join(clientDistPath, "index.html"));
        return;
    }

    res.json({
        success: true,
        message: "3D Viewer Backend Running 🚀"
    });
});

if (fs.existsSync(clientDistPath)) {
    app.use(express.static(clientDistPath));

    app.get("*", (req, res, next) => {
        if (req.path.startsWith("/api") || req.path.startsWith("/uploads")) {
            next();
            return;
        }

        res.sendFile(path.join(clientDistPath, "index.html"));
    });
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});