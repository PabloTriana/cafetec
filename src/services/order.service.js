import Order from "../models/order.model.js"

export const createOrder = async (data) => {
    const getOrder = await Order.findOne({}).sort({ numero: -1 });
    const nextOrder = getOrder ? getOrder.numero + 1 : 1;
    const itemSubtotal = data.items.map(item => {
        const subtotal = item.precio * item.cantidad;
        return {
            ...item,
            subtotal
        }
    })
    const total = itemSubtotal.reduce((acc, item) => acc + item.subtotal, 0);
    const newOrder = await Order.create({
        ...data,
        items: itemSubtotal,
        numero: nextOrder,
        total
    });
    return newOrder;
}

export const getOrders = ({ page = 1, limit = 10, query = {} }) => {
    return Order.find(query)
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 });
}

export const getOrder = (id) => {
    return Order.findById(id);
}

export const updateOrder = (id, data) => {
    const itemSubtotal = data.items.map(item => {
        const subtotal = item.precio * item.cantidad;
        return {
            ...item,
            subtotal
        }
    })
    const total = itemSubtotal.reduce((acc, item) => acc + item.subtotal, 0);
    return Order.findByIdAndUpdate(id, { ...data, items: itemSubtotal, total }, { new: true });
}

export const deletedOrder = (id) => {
    return Order.findByIdAndDelete(id);
}

export const disabledOrder = (id) => {
    return Order.findByIdAndUpdate(
        id,
        { active: false },
        { new: true }
    );
}
