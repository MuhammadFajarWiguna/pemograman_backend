const resSukses = (res, code, status, message,data) => {
    return res.status(code).json({
        status,
        message,
        data
 });
};


const resError = (res, code, status, message) => {
    return res.status(code).json({
        status,
        message,
    })
}

const yes = (res,data) => {
    return res.status(200).json({
        status: "success",
        data
 });
};

module.exports = {resSukses, resError,yes}