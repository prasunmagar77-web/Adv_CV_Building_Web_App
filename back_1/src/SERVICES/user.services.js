const authModel = require("../MODELS/auth.models");

const createUser = async (data) => {
  const user = await authModel.create({
    _id: data._id,
    name: data.name,
    email: data.email,
    password: data.password,
    image: data.image,
  });
  return user;
};

const getUser = async () => {
  const data = await authModel.find();
  return data;
};

const getUserById = async (id, body) => {
  const user = await authModel.findById({ _id: id }, body);
  return user;
};

const updateUser = async (id, data) => {
  const user = await authModel.findByIdAndUpdate(id, data, {
    returnDocument: "after",
    runValidators: true
  });
  return user;
};

const deleteUser = async (id) => {
  const user = await authModel.findByIdAndDelete(id);
  return user;
};

module.exports = { createUser, getUser, getUserById, updateUser, deleteUser };
