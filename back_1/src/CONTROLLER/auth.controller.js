const authServices = require("../SERVICES/auth.services");
const generate = require("../utils/generateToken");

const REGISTER = async (req, res) => {
  try {
    const user = await authServices.register(req.body);
    res.status(200).json({ user:  token });
  } catch (error) {
    res.status(400).json({ msg:`error:${error}` });
  }
};

async function LOGIN(req, res) {
  try {
    const data = await authServices.login(req.body);
    const token = generate.generateToken(data);
    res.cookie("authToken",token,{
      maxAge: 8600 * 1000
    })
    res.json(data);
  } catch (error) {
    res.status(400).json({
      msg: `errro:${error.message}`
    });
  }
}

async function FORGOTPASSWORD(req,res){
  try {
    const user = await authServices.forgotPassword(req.body);
    res.status(200).json({ user });
  } catch (error) {
    res.status(400).json({ msg:`error:${error}` });
  }
}

async function RESETPASSWORD(req,res){
   try {
    const user = await authServices.resetPassowrd(req.body);
    res.status(200).json({ user });
  } catch (error) {
    res.status(400).json({ msg:`error:${error}` });
  }
}

async function Logout(req,res){
  const token = req.cookies.authtoken;
  if(!token)
  {
    res.status(400).json({
      msg:`error: ${error.message}`
    })
  }

  res.clearCookie("authToken");

  res.status(200).json({
    msg: `error: ${error.message}`
  });
}

module.exports = { REGISTER, LOGIN, FORGOTPASSWORD, RESETPASSWORD, Logout };
