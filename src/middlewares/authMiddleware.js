const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { cariUsername, cariUser } = require("../user/service.js");
const { resError } = require("../helper/payload.js");


const loginValidator = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        const user = await cariUsername(username);
        
        if (!user) {
            return resError(res, 404, "error", "User tidak ditemukan");
        }
        const isMatch = await bcrypt.compare(password, user.password);   
        if (!isMatch) {
            return resError(res, 401, "error", "Maaf, password salah");
        }
        req.userLogin = user;
        next()
    
    } catch (error) {
        return resError(res, 500, "error", error.message)
    }
}


const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader)
   return resError(res, 404, "error", "Maaf, token tidak ditemukan, silakan login")

  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Invalid token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; 
    next();
  } catch (error) {
    res.status(401).json({ message: "Maaf, token tidak valid atau kadaluarsa" });
  }
};




module.exports = { 
    authMiddleware, 
    loginValidator,
};
