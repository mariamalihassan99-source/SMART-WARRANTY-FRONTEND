


import { useEffect, useState } from "react";
import { createWarranty } from "../../services/warrantyService";
import { getAllProducts } from "../../services/productServices";
import { useNavigate } from "react-router";
import "../../styles/Warranties.css";
 /// Create Warranty Page
const initialWarrantyData = {
  productId: "",
  warrantyProvider: "",
  startDate: "",
  duration: "",
  durationUnit: "Months",
  expiryDate: ""
};

const CreateWarranty = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [warrantyData, setWarrantyData] = useState(initialWarrantyData);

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
      alert("Warranty created successfully!");
      setWarrantyData(initialWarrantyData);
      navigate("/warranties/all");
    } catch (error) {
      console.error(error);
      alert("Failed to create warranty");
    }
  };

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>Add New Warranty</h1>
          <p>Register a warranty and keep track of its expiry date.</p>
        </div>
      </div>

      <div className="create-product-card">

        <div className="form-heading">
          <h2>Warranty Information</h2>
          <p>Enter the warranty details below.</p>
        </div>

        <form onSubmit={handleSubmit} className="product-form">

          <div className="form-group full-width">
            <label>Select Product</label>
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
          </div>

          <div className="form-group full-width">
            <label>Warranty Provider</label>
            <input
              type="text"
              name="warrantyProvider"
              value={warrantyData.warrantyProvider}
              onChange={handleChange}
              placeholder="Enter warranty provider"
              required
            />
          </div>

          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              name="startDate"
              value={warrantyData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Warranty Duration</label>
            <input
              type="number"
              name="duration"
              value={warrantyData.duration}
              onChange={handleChange}
              placeholder="Enter duration"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Duration Unit</label>
            <select
              name="durationUnit"
              value={warrantyData.durationUnit}
              onChange={handleChange}
            >
              <option value="Months">Months</option>
              <option value="Years">Years</option>
            </select>
          </div>

          <div className="form-group">
            <label>Expiry Date</label>
            <input
              type="date"
              name="expiryDate"
              value={warrantyData.expiryDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-actions full-width">
            <button
              type="button"
              className="cancel-product-btn"
              onClick={() => window.history.back()}
            >
              Cancel
            </button>

            <button type="submit" className="save-product-btn">
              Create Warranty
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateWarranty;
