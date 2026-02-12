
const db = require("../interface/db/models/index.js")
const { User } = db;

const buatUser = async (data) => {
    return await User.create(data);
};

const cariUser = async (email) => {
    return await User.findOne({where: {email}});
};

const cariUsername = async (username) => {
    return await User.findOne({where: {username}})
}

const cariUserById = async (id) => {
    return await User.findByPk(id);
};

const tampilUser = async () => {
    return await User.findAll();
};

const ubahUser = async(id, body) => {
    const data = await User.findByPk(id);
    if (!data) return null;

    await data.update(body);
    return data;
};

const hapusUser = async (id) => {
    return await User.destroy({where: {id}});
};

const cariByRole = async(role) => {
    return await User.findAll({where: { role }});
};

module.exports = {
    buatUser,
    cariUser,
    cariUserById,
    cariUsername,
    tampilUser,
    ubahUser,
    hapusUser,
    cariByRole
}