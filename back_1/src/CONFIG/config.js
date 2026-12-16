require("dotenv").config();

const config = {
  port: process.env.PORT || 9000,
  mongo_uri: process.env.MONGO_URI || "",
  jwt_secret: process.env.JWT_SECRET || "",
  cloudinary: {
    CLOUDINARY_NAME: process.env.CLOUDINARY_NAME || "",
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || "",
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || "",
  },
  resend_api_key:process.env.RESEND_API_KEY || "",
};

module.exports = config;
