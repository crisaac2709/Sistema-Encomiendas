const {ClienteSchema} = require('./cliente.schema.js');
const ClienteService = require('./cliente.service.js');

class ClienteController {
    static async crearCliente(req, res) {
        try {
            const data = req.body;
            const validation = ClienteSchema.safeParse(data);
            if (!validation.success) {
                return res.status(400).json({
                    success: false,
                    message: validation.error.issues.map(issue => issue.message)
                });
            }
            const nuevoCliente = await ClienteService.crearCliente(data);
            return res.status(201).json({
                success: true,
                message: "Cliente creado exitosamente.",
                data: nuevoCliente
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    static async listarClientes(req, res) {
        try {
            const clientes = await ClienteService.listarClientes();
            return res.status(200).json({
                success: true,
                message: "Clientes listados exitosamente.",
                data: clientes
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}


module.exports = ClienteController;