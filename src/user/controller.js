const { buatUser, cariUser, cariUserById, cariUsername, tampilUser, ubahUser, hapusUser, cariByRole } = require("./service.js");

const { resSukses, resError } = require("../helper/payload.js");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");

const createUser = async (req, res) => {
  try {
    const { nama, username, email, password, role } = req.body;

    const hashPassword = await bcrypt.hash(password, 10)

    const profil = req.file ? req.file.filename : null;

    const user = await buatUser({
      nama,
      username,
      email,
      password: hashPassword,
      role,
      profil,
    });
    return resSukses(res, 200, "success", "User berhasil terdaftar", user);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const getByRole = async (req, res) => {
  try {
    const role = req.user.role;
    const data = await cariByRole(role);

    return resSukses(res, 200, "success", "Data berdasarkan role", data);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const getAllData = async (req, res) => {
  try {
    const data = await tampilUser();
    return resSukses(res, 200, "success", "Data User", data);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const getById = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await cariUserById(id);
    return resSukses(res, 200, "success", "Data berdasarkan ID", data);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const updateUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nama, username, email } = req.body;

    let profil = req.targetUser.profil;

    if (req.file) {
      if (profil) {
        const oldPath = path.join(__dirname, "../uploads", profil);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      profil = req.file.filename;
    }

    await ubahUser(id, { nama, username, email, profil });
    return resSukses(res, 200, "success", "User berhasil diupdate");
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const user = req.targetUser;

    if (user.profil) {
      const filePath = path.join(__dirname, "../uploads", user.profil);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await hapusUser(id);
    return resSukses(res, 201, "success", "User berhasil dihapus");
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const adminDashboard = (req, res) => {
  res.json({
    message: "Welcome Admin!",
    user: req.user
  });
};

const kabagPpaDashboard = (req, res) => {
  res.json({
    message: "Welcome Kabag PPA!",
    user: req.user
  });
};

const kabagUmumDashboard = (req, res) => {
  res.json({
    message: "Welcome Kabag Umum!",
    user: req.user
  });
};

const userDashboard = (req, res) => {
  res.json({
    message: "Welcome Mr/Mrs!",
    user: req.user
  });
};

module.exports = {
  createUser,
  getByRole,
  getAllData,
  getById,
  updateUser,
  deleteUser,
  adminDashboard,
  kabagPpaDashboard,
  kabagUmumDashboard,
  userDashboard
};
