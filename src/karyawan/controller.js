const { 
buatKaryawan,
  tampilKaryawan,
  cariIdKaryawan,
  ubahKaryawan,
  hapusKaryawan,
  cariByRole,
  getProfilService
 } = require("./service.js");

const { resSukses, resError,yes } = require("../helper/payload.js");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");

const createKaryawan = async (req, res) => {
  try {
    const { nama_karyawan, username, jabatan, alamat} = req.body;

    const user = await buatKaryawan({
      nama_karyawan,
      username,
      jabatan,
      alamat,
    });
    return resSukses(res, 200, "success", "Data karyawan berhasil terdaftar", user);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const getByRole = async (req, res) => {
  try {
    const role = req.user.role;
    const data = await cariByRole(role);

    return resSukses(res, 200, "success", "Data berdasarkan role", data);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const getAllDataKaryawan = async (req, res) => {
  try {
    const data = await tampilKaryawan();
    return resSukses(res, 200, "success", "Data Karyawan", data);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const getById = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await cariIdKaryawan(id);
    return resSukses(res, 200, "success", "Data berdasarkan ID", data);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const updateKaryawan = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nama_karyawan, username, jabatan, alamat } = req.body;

    const body = { nama_karyawan, username, jabatan, alamat}; 
    const data = await ubahKaryawan(id, body);
    return resSukses(res, 200, "success", "Data karyawan berhasil diupdate", data);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

const deleteKaryawan = async (req, res) => {
  try {
    const id = parseInt (req.params.id);
    const data = await hapusKaryawan(id);
    return resSukses(res, 201, "success", "Data karyawan berhasil dihapus",data);
  } catch (error) {
    return resError(res, 500, "error", error.message)
  }
};

const getProfilKaryawan = async (req, res) => {
  try {
    const data = await getProfilService();
    return yes(res, data);
  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};



module.exports = {
  createKaryawan,
  getByRole,
  getAllDataKaryawan,
  getById,
  updateKaryawan,
  deleteKaryawan,
  getProfilKaryawan
};
