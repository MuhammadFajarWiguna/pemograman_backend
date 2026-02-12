const { resError, resSukses } = require("../helper/payload.js");
const { buatUser, cariUsername } = require("../user/service.js");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  try {
    const { nama, username, email, password, konfirmasi_password, role } = req.body;

    const hashPassword = await bcrypt.hash(password, 10);
    const user = await buatUser({
      nama,
      username,
      email,
      password: hashPassword,
      konfirmasi_password,
      role: "user"
    });
    return resSukses(res, 200, "success", "User berhasil dibuat");
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const loginUser = async (req, res) => {
  try {
    const user = req.userLogin

    const token = jwt.sign(
      {
        id: user.id,
        nama: user.nama,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2d" },
    );
    return res.status(200).json({
      status: "success",
      message: "Login berhasil",
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

module.exports = {
  registerUser,
  loginUser,
};
