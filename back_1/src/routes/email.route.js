const express = require("express");
const EmailController = require("../CONTROLLER/sendEmail.controller");

const emailRoute = express.Router();

emailRoute.post("/send-email", EmailController.EmailSender);

module.exports = emailRoute;