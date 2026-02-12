const express = require("express");
const {
    getRekapCutiUser,
    getRekapCutiByStatus,
    approveController
} = require("./controller.js");

const { authMiddleware } = require("../middlewares/authMiddleware.js");
const { roleMiddleware } = require("../middlewares/roleMiddleware.js");
const { valReportCuti, approvalMidd } = require("../middlewares/validasiID.js")
const router = express.Router();



router.get(
    "/user-cuti/:id",
    authMiddleware,
    roleMiddleware(["admin", "kabagppa", "kabagumum"]),
    valReportCuti,
    getRekapCutiUser
);

router.get(
    "/user-cuti/status/:status",
    authMiddleware,
    roleMiddleware(["admin", "kabagppa", "kabagumum"]),
    getRekapCutiByStatus
);

router.get(
    "/user-approve/:id",
    authMiddleware, 
    roleMiddleware(["admin", "kabagppa", "kabagumum"]), 
    approvalMidd,
    approveController
)

module.exports = router;