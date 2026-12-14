

import { useEffect, useState } from "react";
import { createWarranty } from "../../services/warrantyService";
import { getAllProducts } from "../../services/productServices";
const CreateWarranty = () => {
  const [products, setProducts] = useState([]);

  const [warrantyData, setWarrantyData] = useState({
    productId: "",
    warrantyProvider: "",
    startDate: "",
    duration: "",
    durationUnit: "Months",
    expiryDate: ""
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await getAllProducts(token);
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setWarrantyData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createWarranty(warrantyData);
      alert("Warranty created successfully");
    } catch (error) {
      console.error(error);
      alert("Failed to create warranty");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create Warranty</h2>

      <select
        name="productId"
        value={warrantyData.productId}
        onChange={handleChange}
        required
      >
        <option value="">Select Product</option>

        {products.map((product) => (
          <option key={product._id} value={product._id}>
            {product.productName} - {product.brand}
          </option>
        ))}
      </select>

      <input
        type="text"
        name="warrantyProvider"
        value={warrantyData.warrantyProvider}
        onChange={handleChange}
        placeholder="Warranty Provider"
        required
      />

      <label>Start Date</label>
      <input
        type="date"
        name="startDate"
        value={warrantyData.startDate}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="duration"
        value={warrantyData.duration}
        onChange={handleChange}
        placeholder="Warranty Duration"
        min="1"
        required
      />

      <select
        name="durationUnit"
        value={warrantyData.durationUnit}
        onChange={handleChange}
      >
        <option value="Months">Months</option>
        <option value="Years">Years</option>
      </select>

      <label>Expiry Date</label>
      <input
        type="date"
        name="expiryDate"
        value={warrantyData.expiryDate}
        onChange={handleChange}
        required
      />

      <button type="submit">Create Warranty</button>
    </form>
  );
};

export default CreateWarranty;
