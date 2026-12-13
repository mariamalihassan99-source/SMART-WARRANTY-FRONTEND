
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getProductById, updateProduct, deleteProduct } from "../../services/productServices";

const EditProduct = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [productData, setProductData] = useState({
        productName: "",
        brand: "",
        category: "",
        price: "",
        purchaseDate: "",
        vendor: "",
        serialNumber: ""
    });

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await getProductById(id, token);
                setProductData(response.data);
            } catch (error) {
                console.error("Error fetching product:", error);
            }
        };

        fetchProduct();
    }, [id]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setProductData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await updateProduct(id, productData, token);
            navigate("/products/all");
        } catch (error) {
            console.error("Error updating product:", error);
        }
    };

    const handleDelete = async () => {
        try {
            const token = localStorage.getItem("token");
            await deleteProduct(id, token);
            navigate("/products/all");
        } catch (error) {
            console.error("Error deleting product:", error);
        }
    };
    
    return (
    <form  action='post' onSubmit={handleSubmit}>
      <h2>Edit Product</h2>

      <input
        type="text"
        name="productName"
        value={productData.productName}
        onChange={handleChange}
        placeholder="Product Name"
        required
      />

      <input
        type="text"
        name="brand"
        value={productData.brand}
        onChange={handleChange}
        placeholder="Product Brand"
        required
      />

      <select
        name="category"
        value={productData.category}
        onChange={handleChange}
        required
      >
        <option value="">Select Category</option>
        <option value="Electronics">Electronics</option>
        <option value="Mobile Phones">Mobile Phones</option>
        <option value="Computers & Laptops">Computers & Laptops</option>
        <option value="Home Appliances">Home Appliances</option>
        <option value="Kitchen Appliances">Kitchen Appliances</option>
        <option value="Furniture">Furniture</option>
        <option value="Gaming Devices">Gaming Devices</option>
        <option value="Cameras & Accessories">Cameras & Accessories</option>
        <option value="Watches">Watches</option>
        <option value="Cars">Cars</option>
        <option value="Motorcycles">Motorcycles</option>
        <option value="Car Parts & Accessories">Car Parts & Accessories</option>
        <option value="Other">Other</option>
      </select>

      <input
        type="number"
        name="price"
        value={productData.price}
        onChange={handleChange}
        placeholder="Product Price"
        required
      />

      <input
        type="date"
        name="purchaseDate"
        value={productData.purchaseDate}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="vendor"
        value={productData.vendor}
        onChange={handleChange}
        placeholder="Vendor"
        required
      />

      <input
        type="text"
        name="serialNumber"
        value={productData.serialNumber}
        onChange={handleChange}
        placeholder="Serial Number (Optional)"
      />

      <button  type="submit">Update Product</button>
      <button type="button" onClick={handleDelete}>Delete Product</button>
    </form>
  );
};


export default EditProduct;