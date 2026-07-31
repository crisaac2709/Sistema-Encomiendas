const { ClienteResponse } = require('./cliente.schema.js');
const { Cliente } = require('../../models'); 

class ClienteService {
    static async crearCliente(data) {
        const {nombres, correo, telefono, cedula} = data;
        const clienteEncontrado = await Cliente.findOne({
            where: { cedula, correo }
        });
        if (clienteEncontrado) {
            throw new Error("El cliente ya existe.");
        }
        const nuevoCliente = await Cliente.create(data);
        const clienteResponse = new ClienteResponse(nuevoCliente.id, nuevoCliente.nombres, nuevoCliente.correo, nuevoCliente.telefono);
        return clienteResponse;
    }

    static async listarClientes() {
        const clientes = await Cliente.findAll();

        if (!clientes || clientes.length === 0) {
            throw new Error("No se encontraron clientes");
        }

        const clientesResponse = clientes.map(cliente => {
            return new ClienteResponse(cliente.id, cliente.nombres, cliente.correo, cliente.telefono);
        });

        return clientesResponse;
    }
}


module.exports = ClienteService;