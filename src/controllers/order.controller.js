import * as orderService from "../services/order.service.js";

export const createOrder = async (req, res) => {
    try {
        const order = await orderService.createOrder(req.body);
        const io = req.app.get("io");
        io.emit("new_order", order);
        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getOrders = async (req, res) => {
    try {
        const { page, limit } = req.query;
        const orders = await orderService.getOrders({ page, limit, query: {} });
        res.status(200).json({
            data: orders,
            metadata: {
                page,
                limit,
                total: orders.length
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const getOrder = async (req, res) => {
    try {
        const order = await orderService.getOrder(req.params.id);
        if (!order) res.status(400).json({ error: "Order no encontrado" });
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const updateOrder = async (req, res) => {
    try {
        const order = await orderService.updateOrder(req.params.id, req.body);
        if (!order) res.status(400).json({ error: "Order no encontrado" });
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deletedOrder = async (req, res) => {
    try {
        const order = await orderService.deletedOrder(req.params.id);
        if (!order) res.status(400).json({ error: "Order no encontrado" });
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
