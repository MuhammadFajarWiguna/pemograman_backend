const {
    buatCuti,
    ubahCuti,
    hapusCuti,
    dataCuti,
    cariIdCuti,
    rekap
} = require("./service.js")

const {resSukses, resError} = require("../helper/payload.js");

const createCuti = async (req, res) => {
    try {
        let { tgl_mulai, tgl_selesai, alasan } = req.body;

        tgl_mulai = new Date(tgl_mulai);
        tgl_selesai = new Date(tgl_selesai);
        
        const data = await buatCuti({
            tgl_mulai,
            tgl_selesai,
            alasan,
            userId : req.user.id,
                     
        });
        return resSukses(res, 201, "success", "Data cuti berhasil ditambahkan");
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
};

const allCuti = async (req,res) => {
    try {
        const data = await dataCuti();
        return resSukses(res, 200, "success", "Data cuti",data)
    } catch (error) {
        return resError(res, 500, "error", error.message )
    }
};

const getIdCuti = async (req , res) => {
    try {
        const id = req.params.id;
        const data = await cariIdCuti(id)
        return resSukses(res, 201, "success", "Data cuti berdasarkan ID", data);
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
} 

const updateCuti = async (req, res) => {
    try {
        const {id} = req.params;
        const { tgl_mulai, tgl_selesai, alasan} = req.body;

        const cuti = await ubahCuti(id,{
            tgl_mulai, 
            tgl_selesai,
            alasan,

        })
        return resSukses(res, 200, "success", `Data cuti id-(${id})berhasil diubah`)
    } catch (error) {
        return resError(res, 500, "error", error.message)
    }
};

const deleteCuti = async (req, res) => {
    try {
        await hapusCuti(req.cutiId);
        return resSukses(res,200, "succes", "Data cuti berhasil dihapus" )
    } catch (error) {
        return resError(res,500, "error", error.message);        
    }
};



module.exports = {
    createCuti,
    allCuti,
    getIdCuti,
    updateCuti,
    deleteCuti,
}
