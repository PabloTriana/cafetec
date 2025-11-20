import Client from '../models/client.model.js'

export const createClient = (data) => {
    const client = Client.create(data)
    return client;
};

export const getClients = ({ page = 1, limit = 10, query = {} }) => {
    return Client.find(query)
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 });
};

export const getClient = (id) => {
    return Client.findById(id);
}

export const deletedClient = (id) => {
    return Client.findByIdAndDelete(id);
}

export const disabledClient = (id) => {
    return Client.findByIdAndUpdate(
        id,
        { active: false },
        { new: true }
    );
}

export const updateClient = (id, data) => {
    return Client.findByIdAndUpdate(id, data, { new: true });
}