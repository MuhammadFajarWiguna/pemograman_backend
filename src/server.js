const express = require("express");
require("dotenv").config();
const path = require("path");

const authRoute = require("./auth/router.js");
const userRoute = require("./user/router.js");
const karyawanRoute = require("./karyawan/router.js");
const cutiRoute = require("./cuti/router.js")
const approveRoute = require("./approve/router.js")
const reportRoute = require("./report/router.js");
const { resError } = require("./helper/payload.js");


const app = express();
const PORT = process.env.APP_PORT || 3000;
const HOST = process.env.APP_HOST || "127.0.0.1";

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "/uploads")));
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoute);
app.use("/api/masterdata", userRoute);
app.use("/api/masterdata/karyawan", karyawanRoute);
app.use("/api/cuti", cutiRoute)
app.use("/api/approval",approveRoute)
app.use("/api/report", reportRoute);
app.use((req, res) => {
  resError(res, 404, "error", "Maaf, halaman tidak ditemukan")
})

app.listen(PORT, () => {
  console.log(`Server berjalan di ${HOST} di ${PORT}`);
});

// const {sequelize} = require("./infrastructure/config/koneksi.js");
// app.get("/",async(req, res) => {
//     try {
//         await sequelize.authenticate();
//         return res.status(200).json({message: "Koneksi berhasil"})
//     } catch (error) {
//         return res.status(500).json({message: error.message})
//     }
// })
