const db = require("../interface/db/models/index.js");
const { Karyawan } = db;

const buatKaryawan = async (data) => {
  return await Karyawan.create(data);
};

const tampilKaryawan = async () => {
  return await Karyawan.findAll();
};

const cariIdKaryawan = async (id) => {
  return await Karyawan.findByPk(id);
};

const ubahKaryawan = async (id, body) => {
  const data = await Karyawan.findByPk(id);
  if (!data) return null;

  await data.update(body);
  return data;
};

const hapusKaryawan = async (id) => {
  return await Karyawan.destroy({ where: { id } });
};

const cariByRole = async (role) => {
  return await Karyawan.findAll({ where: { role } });
};

const getProfilService = async () => {
  const data = await Karyawan.findAll({
    attributes: [
      "id",
      "nama_karyawan",
      "username",
      "jabatan",
      "alamat",
      "createdAt",
      "updatedAt"
    ],
    order: [["id", "ASC"]]
  });

  return data;
};



module.exports = {
  buatKaryawan,
  tampilKaryawan,
  cariIdKaryawan,
  ubahKaryawan,
  hapusKaryawan,
  cariByRole,
  getProfilService ,
};
