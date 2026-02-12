const { body} = require("express-validator");
const { validationResult } = require("express-validator");
const {cariUser } = require("../user/service.js")

const validationHandler = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            status: "error",
            message: "Terjadi kesalahan",
            errors: errors.array().map(err => ({
                field: err.path,
                message: err.msg
            }))
        });
    }
    next()
};

const registerValidator = [
    body("nama")
    .notEmpty()
    .withMessage("Nama wajib diisi"),
    
    body("username")
    .notEmpty()
    .withMessage("Username wajib diisi")
    .bail()
    .custom(async (value) => {
        const user = await cariUser(value);
        if (user) {
            throw new Error("Username sudah ada, silakan isi yang lain"); 
        }
        return true;
    }),

    body("email")
    .notEmpty()
    .withMessage("Email wajib diisi")
    .bail()
    .isEmail()
    .withMessage("Format email tidak valid"),

    body("password")
    .notEmpty()
    .withMessage("Password wajib diisi")
    .bail()
    .isLength({min: 6})
    .withMessage("Password minimal 6 karakter"),

    
    body("konfirmasi-password")
    .notEmpty()
    .withMessage("Konfirmasi password wajib diisi")
    .bail()
    .custom((value, {req}) => { 
        if (value !== req.body.password) {
            throw new Error("Konfirmasi password tidak sama dengan password"); 
        }
        return true;
    })
];

const cutiValidator = [
    body("tgl_mulai")
    .notEmpty()
    .withMessage("Tanggal mulai wajib diisi"),

    body("tgl_selesai")
    .notEmpty()
    .withMessage("Tanggal selesai wajib diisi")
    .bail()
    .custom((value, { req }) => {
        if (new Date(value) <= new Date(req.body.tgl_mulai)) {
            throw new Error(
            "Maaf, tanggal selesai harus lebih besar dari tanggal mulai"
            );         
        }
        return true;
    }),

    body("alasan")
    .notEmpty()
    .withMessage("Alasan wajib diisi")
];

const approveValidator = [
    body("cutiId")
    .notEmpty()
    .withMessage("ID cuti wajib diisi"),

    body("status")
    .notEmpty()
    .withMessage("Status wajib diisi"),

    body("catatan")
    .notEmpty()
    .withMessage("Catatan wajib diisi")
    .bail()
    .isLength({min: 3})
    .withMessage("catatan minimal 3 karakter "),
]

module.exports = {
    registerValidator,
    cutiValidator,
    approveValidator,
    validationHandler
}