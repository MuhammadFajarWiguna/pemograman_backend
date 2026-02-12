const express = require("express");
const { registerUser, loginUser } = require("./author.js");

const { loginValidator } = require("../middlewares/authMiddleware.js");

const { registerValidator, validationHandler } = require("../middlewares/validator.js");
const router = express.Router();

router.post("/register", registerValidator, validationHandler, registerUser);
router.post("/login", loginValidator, loginUser);

module.exports = router;
