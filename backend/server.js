require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const dns = require("dns");

const userRoutes = require("./routes/userRoutes");
const partnerRoutes = require("./routes/partnerRoutes");
const busRoutes = require("./routes/busRoutes");
const hotelRoutes = require("./routes/hotelRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();

// ================= Middleware =================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================= Static Files =================

// Frontend Files (index.html, css, js, images)
app.use(express.static(path.join(__dirname, "..")));

// Upload Images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ================= API Routes =================

app.use("/api/users", userRoutes);
app.use("/api/partners", partnerRoutes);
app.use("/api/buses", busRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/payments", paymentRoutes);

// ================= Home Route =================

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "index.html"));
});

// ================= MongoDB =================

dns.setServers(["8.8.8.8", "8.8.4.4"]);

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected ✅");
    })
    .catch((err) => {
        console.log("MongoDB Connection Error ❌");
        console.log(err);
    });

// ================= Server =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});