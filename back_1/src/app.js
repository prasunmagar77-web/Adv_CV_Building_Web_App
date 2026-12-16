const express = require("express");
const authRoutes = require("../src/routes/auth.routes");
const userRoutes = require("../src/routes/user.routes");
const emailRouter = require("../src/routes/email.route");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

app.use(cors({
    origin:"http://localhost:3000"
}));

app.use(express.json());

app.use(cookieParser());

app.use("/api/auth",authRoutes);

app.use("/api/user", userRoutes);

app.use("/api/email",emailRouter);

module.exports = app;