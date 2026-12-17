const express = require("express");
const app = express();
require("dotenv").config();

const connectDB = require("./config/db");
connectDB();

app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/algorithm", require("./routes/algorithmRoutes"));
app.use("/api/gamification", require("./routes/gamificationRoutes"));

const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});