const authModel = require("../MODELS/auth.models");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

const register = async (data) => {
  const { name, email, password } = data;

  const hashing = await bcrypt.hash(password, 10);

  const user = await authModel.create({ name, email, password: hashing });
  return user;
};

const login = async (data) => {

  const user = await authModel.findOne({ email: data.email });

  if (!user) {
    throw {
      message: "user not found....",
    };
  }

const isPassword = await bcrypt.compare(data.password, user.password);

if(isPassword){
  throw{
    message: "invalid"
  }
}
  return {
    _id: user.id,
    name: user.name,
    email: user.email,
  };
};


const forgotPassword = ()=> {
  
}

const resetPassowrd = ()=> {}

module.exports = { register, login, forgotPassword, resetPassowrd };
