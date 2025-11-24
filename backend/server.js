const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const smokeroutes = require("./routes/smoke");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/smoke", smokeroutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`server is running on the ${PORT}`));
