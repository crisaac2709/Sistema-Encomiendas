
const verificarRol = (...rolesPermitidos) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Usuario no autenticado' });
        };
        console.log(req.user)
        if (!rolesPermitidos.includes(req.user.rol)) {
            return res.status(403).json({ 
                mensaje: `Acceso denegado. Se requiere uno de los siguientes roles: ${rolesPermitidos.join(', ')}`            
            });
        };

        next();
    };
};


module.exports = { verificarRol };