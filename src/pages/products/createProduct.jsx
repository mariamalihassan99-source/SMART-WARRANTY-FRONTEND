
import React, { useState } from "react";
import { createProduct } from "../../services/productServices";
import { useNavigate } from "react-router";

const CreateProduct = () => {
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

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProductData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

  console.log("Token exists:", !!token);
  console.log("Token length:", token?.length);

  try {
    await createProduct(productData, token);
    alert("Product created successfully");
    navigate("/products/all");
  } catch (error) {
    console.log("Backend response:", error.response?.data);
    console.log("Status:", error.response?.status);
  }
};

  return (
    <form  action='post' onSubmit={handleSubmit}>
      <h2>Create Product</h2>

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

      <button  type="submit">Create Product</button>
    </form>
  );
};

export default CreateProduct;
