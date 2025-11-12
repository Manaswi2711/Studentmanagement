const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes=require("./routes/auth.Routes")
const studentRoutes = require("./routes/studentRoutes");
const cors = require("cors");
const app = express();
app.use(express.json());
app.use(cors());
app.get("/", (req, res) => {
  res.send("Student Lead API is running");
});
dotenv.config();
connectDB();

app.use("/apiusers",authRoutes)
app.use("/api/students", studentRoutes);

const PORT = process.env.PORT || 4618;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));