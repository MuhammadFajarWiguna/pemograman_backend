const express = require("express");
const { 
    createCuti, 
    allCuti, 
    getIdCuti, 
    updateCuti, 
    deleteCuti,
  
} = require("./controller.js");

const { authMiddleware } = require("../middlewares/authMiddleware.js");
const { roleMiddleware } = require("../middlewares/roleMiddleware.js");
const { cekId, cekIdCuti } = require("../middlewares/validasiID.js");
const router = express.Router();
const { cutiValidator, validationHandler } = require("../middlewares/validator.js");

router.get("/", authMiddleware, roleMiddleware(["admin", "kabagumum", "kabagppa"]), allCuti);
router.get("/:id", authMiddleware, roleMiddleware(["admin", "kabagppa", "kabagumum"]),  getIdCuti);

router.patch("/update/:id", authMiddleware, cutiValidator, cekIdCuti, validationHandler, roleMiddleware(["admin", "user"]), updateCuti);

router.post("/create", authMiddleware, cutiValidator, validationHandler, roleMiddleware(["user", "admin"]), createCuti);

router.delete("/delete/:id", authMiddleware, roleMiddleware(["admin", "user"]), cekIdCuti, deleteCuti);


module.exports = router;
