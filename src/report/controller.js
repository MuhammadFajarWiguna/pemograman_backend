const {
    rekap,
    rekapStatus
} = require("./service.js")
const { getApprovalByKabag } = require("./service.js");
const { resSukses,resError,yes } = require("../helper/payload.js");

const getRekapCutiUser = async(req, res) => {
    try {
        
        const  id  = parseInt(req.params.id);
        
        const data= await rekap(id)

        const total_cuti = data.length;
        const total_disetujui = data.filter(d => d.status === "disetujui").length;
        const total_ditolak = data.filter(d => d.status === "ditolak").length;
        const total_pending = data.filter(d => d.status === "pending").length;
   
    
        return resSukses(res, 201, "success", "Data cuti",{
            id,
            total_cuti,
            total_disetujui,
            total_ditolak,
            total_pending,
            detail: data
        });
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
};

const getRekapCutiByStatus = async (req , res) => {
    try {
        const status = req.params.status;

        const data = await rekapStatus(status);

        const total = data.length;

        return resSukses(res, 201, "success", "Data status cuti",{
            total,
            detail: data 
        });
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
};


const approveController = async (req, res) => {
    try {
        const kabagId = req.params.id;
        const data = await getApprovalByKabag(kabagId);
        return yes(res, data);
    } catch (error) {
        resError(res, 500, "error", error.message);
    }
}


module.exports = {
    getRekapCutiUser,
    getRekapCutiByStatus,
    approveController
}