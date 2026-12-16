const express = require("express");
const authController = require("../CONTROLLER/auth.controller");


const authRoutes = express.Router();


authRoutes.post("/register", authController.REGISTER);

authRoutes.post("/login", authController.LOGIN);

authRoutes.post("/forgot-password", authController.FORGOTPASSWORD);

authRoutes.post("/reset-password", authController.RESETPASSWORD);

authRoutes.get("/logout",authController.Logout);

module.exports = authRoutes;