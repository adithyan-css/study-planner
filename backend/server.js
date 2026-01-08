const subjectRoutes = require("./routes/subjectRoutes");
const userRoutes = require("./routes/userRoutes");


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/subjects", subjectRoutes);
app.use("/api/users", userRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.error(" MongoDB error:", err));

app.get("/", (req, res) => {
  res.send("Study Planner Backend Running");
});

app.listen(5000, () => {
  console.log(" Server running on port 5000");
});
