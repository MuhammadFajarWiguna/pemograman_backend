const { where } = require("sequelize");
const db = require("../interface/db/models/index.js");
const { Cuti, User, Approval } = db;

const rekap = async (userId) => {
  return await Cuti.findAll({
    where: { userId },
    attributes: ["id", "tgl_mulai", "tgl_selesai", "alasan", "status"],
    order: [["createdAt", "DESC"]],
  });
};

const rekapStatus = async (status) => {
    return await Cuti.findAll({
        where: {status},
        attributes: ["tgl_mulai", "tgl_selesai","alasan", "status"],
        order: [["createdAt", "DESC"]],
    })
}

const getApprovalByKabag = async (kabagId) => {
  const approvals = await Approval.findAll({
    where: { userId: kabagId },
    include: [
      {
        model: User,
        as: "approver",
        attributes: ["id", "nama"],
      },
      {
        model: Cuti,
        as: "cuti",
        include: [
          {
            model: User,
            as: "user",
            attributes: ["id", "nama"],
          },
        ],
      },
      {
        model: User,
        as: "updater",
        attributes: ["id", "nama"],
      },
    ],
  });

  const total_approval = approvals.length;
  const total_disetujui = approvals.filter((a) => a.cuti.status === "disetujui").length;
  const total_ditolak = approvals.filter((a) => a.cuti.status === "ditolak").length;
  const total_pending = approvals.filter((a) => a.cuti.status === "pending").length;

  const detail = approvals.map((app) => ({
    id: app.id,
    catatan: app.catatan,
    user: {
      id: app.approver.id,
      nama: app.approver.nama,
    },
    cuti: {
      id: app.cuti.id,
      tgl_mulai: app.cuti.tgl_mulai,
      tgl_selesai: app.cuti.tgl_selesai,
      alasan: app.cuti.alasan,
      status: app.cuti.status,
      user: {
        id: app.cuti.user.id,
        nama: app.cuti.user.nama,
      }
    }
  }));

  return {
    kabagId,
    total_approval,
    total_disetujui,
    total_ditolak,
    total_pending,
    detail
  };
};

module.exports = {
    rekap,
    rekapStatus,
    getApprovalByKabag
}