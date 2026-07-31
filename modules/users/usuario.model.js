const {DataTypes} = require('sequelize');
const {sequelize} = require('../../database/conection.js');


const Usuario = sequelize.define('Usuario', {
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        maxlength: 80,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    rol: {
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    tableName: "Usuarios",
    timestamps: true,
})


module.exports = Usuario