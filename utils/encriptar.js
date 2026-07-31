const bcript = require('bcrypt');

const encriptarPassword = async (password) => {
    const salt = await bcript.genSalt(10);
    const hashedPassword = await bcript.hash(password, salt);
    return hashedPassword;
}

module.exports = {encriptarPassword}