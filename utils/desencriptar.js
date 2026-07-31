const bcript = require('bcrypt');

const compararPassword = async (password, hashedPassword) => {
    return await bcript.compare(password, hashedPassword);
}


module.exports = {compararPassword}