const { where } = require("sequelize");
const db = require("../interface/db/models/index.js");
const { Approval, Cuti } = db;

const dataApprove = async () => {
  return await Approval.findAll({
    include: ["approver", "cuti", "updater"],
  });
};

const cariIdApprove = async (id) => {
  return await Approval.findByPk(id, {
    include: ["approver", "cuti", "updater"],
  });
};

const buatApprove = async (data) => {
  return await Approval.create(data);
};

const cutiApp = async (id, status) => {
  const data = await Cuti.findByPk(id);
  return data.update(status);
};


const ubahApprove = async (id, data, userId) => {
  const approve = await Approval.findByPk(id);
  if (!approve) return null;
  return await Approval.update({
    catatan: data.catatan,
    updatedBy : userId,
  },
  {
    where: {id},
  }
 )
};

const hapusApprove = async (id) => {
  return await Approval.destroy({
    where: { id },
  });
};

module.exports = {
  buatApprove,
  cariIdApprove,
  ubahApprove,
  hapusApprove,
  dataApprove,
  cutiApp,
};
