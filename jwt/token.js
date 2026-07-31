const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const SECRET_KEY = process.env.SECRET_KEY;

const generarToken = (payload) => {
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '7d'});
    return token;
}

const verificarToken = (token) => {
    return jwt.verify(token, SECRET_KEY);
}


module.exports = { generarToken, verificarToken };

