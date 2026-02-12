const express = require("express");
const { getProfilKaryawan,createKaryawan, getByRole, getAllDataKaryawan, getById, updateKaryawan, deleteKaryawan } = require("./controller.js");

const { authMiddleware } = require("../middlewares/authMiddleware.js");
const { roleMiddleware, canUpdateKaryawan,canDeleteKaryawan } = require("../middlewares/roleMiddleware.js");
const { cekIdKaryawan } = require("../middlewares/validasiID.js");
const router = express.Router();

router.get(
    "/profil",
    authMiddleware,
    roleMiddleware(["admin", "kabagppa","kabagumum"]),
    getProfilKaryawan
)
router.get("/", authMiddleware, roleMiddleware(["admin", "kabagppa", "kabagumum"]), getAllDataKaryawan);
router.get("/:id", authMiddleware,roleMiddleware(["admin", "kabagppa", "kabagumum"]), cekIdKaryawan, getById);


router.post("/create", authMiddleware,roleMiddleware(["admin"]), createKaryawan);

router.patch("/update/:id", authMiddleware,roleMiddleware(["admin"]),cekIdKaryawan, canUpdateKaryawan, updateKaryawan);

router.delete("/delete/:id", authMiddleware,roleMiddleware(["admin"]),cekIdKaryawan, canDeleteKaryawan, deleteKaryawan);

module.exports = router;
