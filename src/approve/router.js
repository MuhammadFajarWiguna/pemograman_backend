const express = require("express");
const { createApprove, getAllApprove, getApproveById, updateApprove, deleteApprove } = require("./controller.js");

const { authMiddleware } = require("../middlewares/authMiddleware.js");
const { roleMiddleware } = require("../middlewares/roleMiddleware.js");
const { approveValidator, validationHandler } = require("../middlewares/validator.js");
const { validasiCreateApp,app,valCreateApp} = require("../middlewares/validasiID.js")


const router = express.Router();

router.get("/", authMiddleware, roleMiddleware(["admin", "kabagppa", "kabagumum"]), getAllApprove);

router.get("/:id", authMiddleware, roleMiddleware(["admin", "kabagppa", "kabagumum"]), getApproveById);

router.post(
  "/create",
  authMiddleware,
  valCreateApp,
  approveValidator,
  validationHandler,
  roleMiddleware(["user", "kabagppa", "kabagumum"]),
  createApprove,
);

router.patch(
    "/update/:id", 
    authMiddleware, 
    approveValidator,
    validationHandler,
    validasiCreateApp,
    roleMiddleware(["admin", "kabagppa", "kabagumum"]),
    updateApprove);

router.delete(
    "/delete/:id",
     authMiddleware,
     app,
     roleMiddleware(["admin", "kabagppa", "kabagumum"]), 
     deleteApprove
    );

module.exports = router;
