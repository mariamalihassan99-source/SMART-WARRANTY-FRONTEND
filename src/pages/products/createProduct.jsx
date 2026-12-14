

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
        const response = await getAllProducts();
        setProducts(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setWarrantyData({
      ...warrantyData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createWarranty(warrantyData);
      alert("Warranty created successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to create warranty");
    }
  };

  return (
    <div>
      <h2>Create Warranty</h2>

      <form onSubmit={handleSubmit}>
        <label>Select Product</label>
        <select
          name="productId"
          value={warrantyData.productId}
          onChange={handleChange}
          required
        >
          <option value="">Choose Product</option>

          {products.map((product) => (
            <option key={product._id} value={product._id}>
              {product.productName} - {product.brand}
            </option>
          ))}
        </select>

        <label>Warranty Provider</label>
        <input
          type="text"
          name="warrantyProvider"
          value={warrantyData.warrantyProvider}
          onChange={handleChange}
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

        <label>Duration</label>
        <input
          type="number"
          name="duration"
          value={warrantyData.duration}
          onChange={handleChange}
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
    </div>
  );
};

export default CreateWarranty;
