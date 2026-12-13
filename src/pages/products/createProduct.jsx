
import React, { useState } from "react";
import { createProduct } from "../../services/productServices";

const CreateProduct = () => {
    const [productData, setProductData] = useState({
        name: "",
        description: "",
        price: 0,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProductData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        try {
            await createProduct(productData, token);
            alert("Product created successfully");
        } catch (error) {
            console.error(error);
            alert("Failed to create product");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                value={productData.name}
                onChange={handleChange}
                placeholder="Product Name"
            />
            <input
                type="text"
                name="description"
                value={productData.description}
                onChange={handleChange}
                placeholder="Product Description"
            />
            <input
                type="number"
                name="price"
                value={productData.price}
                onChange={handleChange}
                placeholder="Product Price"
            />
            <button type="submit">Create Product</button>
        </form>
    );
};

export default CreateProduct;