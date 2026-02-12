const { cariUserById } = require("../user/service.js")
const { resError } = require("../helper/payload.js");
const { cariIdCuti } = require("../cuti/service.js");
const { Cuti,Approval,User} = require("../interface/db/models/index.js");
const { cariIdKaryawan } = require("../karyawan/service.js");
const { where } = require("sequelize");


const cekId = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const user = await cariUserById(id);
    if (!user) {
        return resError(res, 404, "error", "Data tidak ditemukan");
    }
    next();
} catch (error) {
   return resError(res, 500, "error", error.message)
  }
};

const cekIdKaryawan = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const karyawan = await cariIdKaryawan(id);
    if (!karyawan) {
        return resError(res, 404, "error", "Data tidak ditemukan");
    }
    next();
} catch (error) {
   return resError(res, 500, "error", error.message)
  }
};

const cekIdCuti = async (req, res, next) => {
 try {
    const cutiId = Number(req.params.id);
    const userId = req.user.id;

    const cuti = await cariIdCuti(cutiId);
    if (!cuti) {
        return resError(res, 404, "error", "Maaf, data cuti tidak ditemukan");
    }
    if (cuti.userId !== userId && req.user.role !== "admin") {
      return resError(res, 403, "error", "Maaf,akses ditolak")
    }
    req.cutiId = cutiId;
    next();
} catch (error) {
   return resError(res, 500, "error", error.message)
  }
}

const validasiCreateApp = async (req,res, next) => {
  try {
    const { id } = req.params;
    const { cutiId } = req.body;
    const cuti = await Cuti.findByPk(cutiId);
    if (!cuti) {
      return resError(res, 404, "error", "Maaf, data cuti tidak ditemukan")
    }

    const sudahAda = await Approval.findOne({
      where: {cutiId},
    });

    if (sudahAda) {
      return resError(res, 400, "error", "Maaf, data cuti sudah ada")
    }

    const approval = await Approval.findByPk(id);

    if (!approval) {
      return resError(res, 404, "Maaf, data approval tidak ditemukan")
    }
    next()
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const app = async(req, res, next) => {
try {
  const { id } = req.params;
  const app = await Approval.findByPk(id)
  if (!app) {
    return resError(res, 404,"error", "Maaf,data approval tidak ditemukan")
  }
  next()
} catch (error) {
  return resError(res, 403, "error", error.message)
}
};

const valCreateApp = async (req,res, next) => {
  try {
    const { cutiId } = req.body;
    const cuti = await Cuti.findByPk(cutiId);
    if (!cuti) {
      return resError(res, 404, "error", "Maaf, data cuti tidak ditemukan")
    }

    const sudahAda = await Approval.findOne({
      where: {cutiId},
    });

    if (sudahAda) {
      return resError(res, 400, "error", "Maaf, data cuti sudah ada")
    }

    next()
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const valReportCuti = async ( req, res, next) => {
  try {
    const userId  = parseInt(req.params.id);
    const cuti = await Cuti.findOne({where: {userId}})
    if (!cuti) {
      return resError(res, 404, "error", `Maaf, data cuti dari user id-(${userId}) tidak ditemukan`)
    }
    next()
  } catch (error) {
    return resError(res, 500, "error", error.message)
  }
}

const approvalMidd = async (req, res, next) => {
  try {
    const kabagId = parseInt(req.params.id, 10);

    const total = await Approval.count({
      where: {userId: kabagId},
    });

    if (total === 0) {
      return resError(res, 404, "error", "Maaf belum ada data approval oleh kepala bagian ini",
        
      )
    }
    next()
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
}

module.exports = {cekId,cekIdCuti, validasiCreateApp,app,valCreateApp,cekIdKaryawan,valReportCuti,approvalMidd}