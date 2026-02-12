const express = require("express");
const { createUser, getByRole, getAllData, getById, updateUser, deleteUser, adminDashboard, kabagPpaDashboard, kabagUmumDashboard, userDashboard } = require("./controller.js");

const uploadUser = require("../multer/uploadUser.js");
const { authMiddleware } = require("../middlewares/authMiddleware.js");
const { roleMiddleware, canUpdateUser, canDeleteUser } = require("../middlewares/roleMiddleware.js");
const { cekId } = require("../middlewares/validasiID.js");

const router = express.Router();

router.get("/", authMiddleware, getAllData);
router.get("/data/:id", authMiddleware, cekId, getById);

router.patch("/update/:id", authMiddleware, canUpdateUser, uploadUser.single("profil"), updateUser);
router.get("/admin", authMiddleware, cekId, roleMiddleware(["admin"]), adminDashboard);

router.get("/kabagppa", authMiddleware, roleMiddleware(["kabagppa"]), kabagPpaDashboard);

router.get("/kabagumum", authMiddleware, roleMiddleware(["kabagumum"]), kabagUmumDashboard);

router.post("/create", authMiddleware, roleMiddleware(["admin"]), uploadUser.single("profil"), createUser);

router.get("/user", authMiddleware, roleMiddleware(["user"]), userDashboard);

router.delete("/delete/:id", authMiddleware, cekId, canDeleteUser, deleteUser);

module.exports = router;
