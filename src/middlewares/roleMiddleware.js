const { resError } = require("../helper/payload");
const { cariIdKaryawan } = require("../karyawan/service");
const { cariUserById } = require("../user/service");

const roleMiddleware = (allowedRoles) => {
  return (req, res, next) => {
    
    const userRole = req.user.role;
    if (!allowedRoles.includes(userRole)) {
   return resError(res, 403, "error", "Maaf, akses ditolak")
    }
    next();
  };
};



const canUpdateUser = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
       return resError(res, 400, "error", "ID tidak valid")
    }

    const targetUser = await cariUserById(id);
    if (!targetUser) {
       return resError(res, 404, "error", "Data tidak ditemukan")
    }

    const loginUser = req.user;

    if (loginUser.role === "user" && loginUser.id !== id) {
       return resError(res, 400, "error", "Maaf, anda tidak punya izin mengubah data user lain")
    }

    req.targetUser = targetUser;
    next()
  } catch (error) {
     return resError(res, 500, "error", error.message)
  }
};

const canUpdateKaryawan = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
       return resError(res, 400, "error", "ID tidak valid")
    }

    const targetUser = await cariIdKaryawan(id);
    if (!targetUser) {
       return resError(res, 404, "error", "Data tidak ditemukan")
    }

    const loginUser = req.user;

    if (loginUser.role === "user" && loginUser.id !== id) {
       return resError(res, 400, "error", "Maaf, anda tidak punya izin mengubah data user lain")
    }

    req.targetUser = targetUser;
    next()
  } catch (error) {
     return resError(res, 500, "error", error.message)
  }
};

const canDeleteUser = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return resError(res, 400, "error", "ID tidak valid");
    }

    const targetUser = await cariUserById(id);
    if (!targetUser) {
      return resError(res, 404, "error", "Data tidak ditemukan");
    }

    const loginUser = req.user;

    if (loginUser.role === "admin" && loginUser.id !== id) {
      return resError(
        res,
        403,
        "error",
        "Admin tidak boleh menghapus data user lain"
      );
    }

    if (loginUser.role === "user" && loginUser.id !== id) {
      return resError(
        res,
        403,
        "error",
        "Anda tidak punya izin menghapus data user lain"
      );
    }

    req.targetUser = targetUser;
    next();
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const canDeleteKaryawan = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return resError(res, 400, "error", "ID tidak valid");
    }

    const targetUser = await cariIdKaryawan(id);
    if (!targetUser) {
      return resError(res, 404, "error", "Data tidak ditemukan");
    }

    const loginUser = req.user;


    if (loginUser.role === "user" && loginUser.id !== id) {
      return resError(
        res,
        403,
        "error",
        "Anda tidak punya izin menghapus data user lain"
      );
    }

    req.targetUser = targetUser;
    next();
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};






module.exports = {roleMiddleware,canDeleteUser,canUpdateUser,canUpdateKaryawan, canDeleteKaryawan}