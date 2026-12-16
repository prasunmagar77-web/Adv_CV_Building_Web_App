const config = require("../CONFIG/config");
const jwt = require("jsonwebtoken");

const generateToken = (payload) => {
  try {
    const token = jwt.sign(payload, config.jwt_secret, {
      expiresIn: "1d",
    });

    return token;
  } catch (error) {
    throw {
      msg: `error:${error.message}`,
    };
  }
};

module.exports = { generateToken };
