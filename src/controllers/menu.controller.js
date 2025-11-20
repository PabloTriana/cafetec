import * as menuService from "../services/menu.service.js";

export const createMenu = async (req, res) => {
    const ingredientes = JSON.parse(req.body.ingredientes);
    try {
        const menu = await menuService.createMenu({
            ...req.body,
            ingredientes,
            imagen: req.file ? req.file.path : null
        });
        res.status(201).json(menu);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const getMenuCatalog = async (req, res) => {
    try {
        const { page, limit } = req.query;
        const menu = await menuService.getMenuCatalog({ page, limit, query: {} });
        res.status(200).json({
            data: menu,
            metadata: {
                page, limit,
                total: menu.length
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getMenu = async (req, res) => {
    try {
        const menu = await menuService.getMenu(req.params.id);
        if (!menu) res.status(400).json({ error: "Menu no encontrado" });
        res.status(200).json(menu);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateMenu = async (req, res) => {
    console.log('***');
    console.log(req.body);
    console.log('****');
    try {
        const menu = await menuService.updateMenu(req.params.id, {
            ...req.body,
            imagen: req.file ? req.file.path : null
        });
        if (!menu) res.status(400).json({ error: "Menu no encontrado" });
        res.status(200).json(menu);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export const deletedMenu = async (req, res) => {
    try {
        const menu = await menuService.deletedMenu(req.params.id);
        if (!menu) res.status(400).json({ error: "Menu no encontrado" });
        res.status(200).json(menu);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}