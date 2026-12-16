const cloudinary = require("cloudinary").v2;
const config = require("../CONFIG/config");

const connectCloudinary = () => {
  cloudinary.config({
    cloud_name: config.cloudinary.CLOUDINARY_NAME,
    api_key: config.cloudinary.CLOUDINARY_API_KEY,
    api_secret: config.cloudinary.CLOUDINARY_API_SECRET,
  });
  console.log("cloudinary is connected successfully......");
};

module.exports = connectCloudinary;
