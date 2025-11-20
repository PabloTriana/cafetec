import * as clientService from "../services/client.service.js";

export const createClient = async (req, res) => {
    try {
        const client = await clientService.createClient(req.body);
        res.status(201).json(client);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getClients = async (req, res) => {
    try {
        const { page, limit } = req.query;
        const clients = await clientService.getClients({ page, limit, query: {} });
        res.status(200).json({
            data: clients,
            metadata: {
                page,
                limit,
                total: clients.length
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const getClient = async (req, res) => {
    try {
        const client = await clientService.getClient(req.params.id);
        if (!client) res.status(404).json({ error: "Cliente no encontrado" });
        res.status(200).json(client);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deletedClient = async (req, res) => {
    try {
        const client = await clientService.deletedClient(req.params.id);
        if (!client) res.status(404).json({ error: "Cliente no encontrado" });
        res.status(200).json(client);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateClient = async (req, res) => {
    try {
        const client = await clientService.updateClient(req.params.id, req.body);
        if (!client) res.status(404).json({ error: "Cliente no encontrado" });
        res.status(200).json(client);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};