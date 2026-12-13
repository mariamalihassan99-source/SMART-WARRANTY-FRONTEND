

import axios from "axios";


const api = axios.create({
    baseURL: import.meta.env.VITE_BACK_END_SERVER_URL,
});


//create a new product
    
export const createProduct = async (productData, token) => {
    const response = await api.post("/products", productData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
};
//get all products
export const getAllProducts = (token) => {
    return api.get("/products", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};
//get a product by id
export const getProductById = (id, token) => {
    return api.get(`/products/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};
//update a product by id
export const updateProduct = (id, productData, token) => {
    return api.put(`/products/${id}`, productData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};
//delete a product by id
export const deleteProduct = (id, token) => {
    return api.delete(`/products/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};  
