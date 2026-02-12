

const db = require("../interface/db/models/index.js");
const { Cuti } = db;

const dataCuti = async () => {
    return await Cuti.findAll()
};

const cariIdCuti = async (id) => {
    return await Cuti.findByPk(id);
}

const buatCuti = async (data) => {
    return await Cuti.create(data)
};



const ubahCuti = async (id, data) => {
    const cuti = await Cuti.findByPk(id)
    if (!cuti) return null;
    return await cuti.update(data)
}

const hapusCuti = async (id) => {
    return await Cuti.destroy({
        where: {id}
    })
}



module.exports ={
    buatCuti,
    cariIdCuti,
    ubahCuti,
    hapusCuti,
    dataCuti,
}