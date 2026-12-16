const userServices = require("../SERVICES/user.services");
const FileUpload = require("../utils/fileUpload");

const CREATEUSER = async (req, res) => {
  try {
  
    const user = await userServices.createUser(req.body);
    const uploader = FileUpload.uploadFile(req.files);
    user.image =  uploader.map((r) => r.secure_url);
    console.log(user);
    
    res.status(200).json({
      msg: "user is successfully created....",
      user,
    });
  } catch (error) {
    res.status(400).json({
      msg: `error: ${error.message}`,
    });
  }
};

const GETUSER = async (req, res) => {
  try {
    const data = req.body;
    const result = await userServices.getUser(data);    
    res.status(200).json({
      msg: "users data is fetched",
      result,
    });
  } catch (error) {
    res.status(400).json({
      msg: `error : ${error.messsage}`,
    });
  }
};

const GETUSERBYID = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const result = await userServices.getUserById(id, data);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      msg: `error: ${error.message}`,
    });
  }
};

const UPDATEUSER = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const result = await userServices.updateUser(id,data);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      msg: `error:${error.message}`,
    });
  }
};

const DELETEUSER = async (req, res) => {
  const {id} = req.params;
  const user = await userServices.deleteUser(id);

  res.status(200).json({
    msg:`user is successfully deleted: ${id}`
  })
};

module.exports = { CREATEUSER, GETUSER, GETUSERBYID, UPDATEUSER, DELETEUSER };
