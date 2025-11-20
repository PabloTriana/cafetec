import Menu from '../models/menu.model.js';

export const createMenu = (data) => {
    const menu = Menu.create(data);
    return menu;
}

export const getMenuCatalog = ({ page = 1, limit = 10, query = {} }) => {
    return Menu.find(query)
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 })
};

export const getMenu = (id) => {
    return Menu.findById(id);
};

export const updateMenu = (id, data) => {
    return Menu.findByIdAndUpdate(id, data, { new: true });
};

export const deletedMenu = (id) => {
    return Menu.findByIdAndDelete(id);
};

export const disabledMenu = (id) => {
    return Menu.findByIdAndUpdate(
        id,
        { active: false },
        { new: true }
    );
}