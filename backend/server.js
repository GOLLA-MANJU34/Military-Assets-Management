require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const connectDB = require("./config/db");

// route imports
const assetRoutes = require("./routes/assetRoutes");
const purchaseRoutes = require("./routes/purchaseRoutes");
const transferRoutes = require("./routes/transferRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

// database connection
connectDB();

// middlewares
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// logging middleware (helps debugging in production)
app.use(morgan("dev"));

// health check route
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "API working",
  });
});

// main routes
app.use("/api/assets", assetRoutes);

app.use("/api/purchases", purchaseRoutes);

app.use("/api/transfers", transferRoutes);

app.use("/api/assignments", assignmentRoutes);

app.use("/api/users", userRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,

    message: "Route not found",
  });
});

// global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,

    message: err.message || "Server Error",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
