import { broadcastUpdate } from "../server";
import { dbClientsService } from "../services/database/db.clients.service";
export class clientController {
    static async createClient(req, res) {
        try {
            const clientData = req.body;
            if (!clientData) {
                return res.status(400).json({
                    success: false,
                    message: `bad request`,
                });
            }
            const response = await dbClientsService.createClient(clientData.clientName);
            // Broadcast client creation
            const allClients = await dbClientsService.getAllClients();
            broadcastUpdate("CLIENTS_UPDATED", {
                success: true,
                message: "new client created",
                data: allClients,
            });
            return res.status(201).json({
                success: true,
                message: `client successfully created`,
                data: response,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `internal server error`,
            });
        }
    }
    static async deleteClient(req, res) {
        try {
            const { clientId } = req.params;
            if (!clientId) {
                return res.status(400).json({
                    success: false,
                    message: `bad request`,
                });
            }
            await dbClientsService.deleteClient(clientId);
            // Broadcast client deletion
            const allClients = await dbClientsService.getAllClients();
            broadcastUpdate("CLIENTS_UPDATED", {
                success: true,
                message: "client deleted",
                data: allClients,
            });
            return res.status(204).json({
                success: true,
                message: `successfully deleted client`,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `internal server error`,
            });
        }
    }
    static async updateClient(req, res) {
        try {
            const { clientId } = req.params;
            const clientData = req.body;
            if (!clientId || !clientData) {
                return res.status(400).json({
                    success: false,
                    message: `bad request`,
                });
            }
            const response = await dbClientsService.updateClient(clientId, clientData);
            // Broadcast client update
            const allClients = await dbClientsService.getAllClients();
            broadcastUpdate("CLIENTS_UPDATED", {
                success: true,
                message: "client updated",
                data: allClients,
            });
            return res.status(200).json({
                success: true,
                message: `updated client`,
                data: response,
            });
        }
        catch (error) {
            return res.status(500).json({
                success: false,
                message: `internal server error`,
            });
        }
    }
    static async getClient(req, res) {
        const { clientId } = req.params;
        try {
            if (!clientId) {
                const response = await dbClientsService.getAllClients();
                return res.status(200).json({
                    success: true,
                    message: `successfully fetched data`,
                    data: response,
                });
            }
            else {
                if (isNaN(clientId)) {
                    return res.status(400).json({
                        success: false,
                        message: `bad request`,
                    });
                }
                const response = await dbClientsService.getClientById(clientId);
                return res.status(200).json({
                    success: true,
                    message: `successfully fetched data`,
                    data: response,
                });
            }
        }
        catch (error) {
            if (isNaN(clientId)) {
                return res.status(500).json({
                    success: false,
                    message: `Internal server error`,
                });
            }
        }
    }
}
