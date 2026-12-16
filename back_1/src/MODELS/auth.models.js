const mongoose = require("mongoose");


const authSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, 
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    image:{
      type: String
    },
  },
  { timestamps: true }
);

const authModel = mongoose.model("auth",authSchema);

module.exports = authModel;