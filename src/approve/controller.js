const { buatApprove, cariIdApprove, ubahApprove, hapusApprove, dataApprove, cutiApp } = require("./service.js");

const { resSukses, resError } = require("../helper/payload.js");

const createApprove = async (req, res) => {
  try {
    const { cutiId, status, catatan } = req.body;
    console.log(req.user);

    const data = await buatApprove({
      userId: req.user.id,
      cutiId,
      catatan,
    });

    const updated = await cutiApp(cutiId, { status })

    return resSukses(res, 201, "success", "Data Approval berhasil ditambahkan");
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const getAllApprove = async (req, res) => {
  try {
    const approves = await dataApprove();
    return resSukses(res, 200, "success", "Daftar Data Approval", approves);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const getApproveById = async (req, res) => {
  try {
    const { id } = req.params;
    const approve = await cariIdApprove(id);
    return resSukses(res, 201, "success", "Data Approval berdasarkan ID", approve);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const updateApprove = async (req, res) => {
  try {
    const { id } = req.params;
    const { cutiId, status, catatan } = req.body;
    const user = req.user;

    const approve = await cariIdApprove(id) 

    await ubahApprove(id, {catatan}, user.id);
    await cutiApp(cutiId, {status});
    
    const fullApprove = await cariIdApprove(id)
    return resSukses(res, 200, "success", "Data Approval berhasil diupdate", );
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const deleteApprove = async (req, res) => {
  try {
    const { id } = req.params;
    
    const approve = await cariIdApprove(id);

    await hapusApprove(id);
    return resSukses(res, 200, "success", "Data Approval berhasil dihapus");
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

module.exports = {
  createApprove,
  getAllApprove,
  getApproveById,
  updateApprove,
  deleteApprove,
};
