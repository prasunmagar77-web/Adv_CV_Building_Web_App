const express = require("express");
const userController = require("../CONTROLLER/user.controller");
const validate = require("../middleware/validator");
const userSchema = require("../libs/schema/user.schema")

const userRoutes = express.Router();

userRoutes.post("/create-user",validate(userSchema),userController.CREATEUSER);

userRoutes.get("/get-allUser", userController.GETUSER);

userRoutes.get("/get-userbyid/:id",userController.GETUSERBYID);

userRoutes.put("/update-user/:id",userController.UPDATEUSER);

userRoutes.delete("/delete-user/:id",userController.DELETEUSER);

module.exports = userRoutes;