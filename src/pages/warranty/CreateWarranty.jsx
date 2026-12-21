
import { useEffect, useState } from "react";
import { createWarranty } from "../../services/warrantyService";
import { getAllProducts } from "../../services/productServices";
import { useNavigate } from "react-router";
import "../../styles/Warranties.css";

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
  const [warrantyFile, setWarrantyFile] = useState(null);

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

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png"
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload a PDF, JPG, JPEG or PNG file.");
      e.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10 MB.");
      e.target.value = "";
      return;
    }

    setWarrantyFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      Object.entries(warrantyData).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (warrantyFile) {
        formData.append("warrantyDocument", warrantyFile);
      }

      const token = localStorage.getItem("token");

      await createWarranty(formData, token);

      alert("Warranty created successfully!");

      setWarrantyData(initialWarrantyData);
      setWarrantyFile(null);

      navigate("/warranties/all");

    } catch (error) {
      console.error("Warranty creation error:", error.response?.data || error);
      alert("Failed to create warranty.");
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

          {/* Warranty Document Upload */}
          <div className="form-group full-width">
            <label>Warranty Document (Optional)</label>

            <div className="warranty-upload-box">

              <div className="warranty-upload-icon">
                📄
              </div>

              <p>Upload your warranty document</p>

              <small>PDF, JPG, JPEG or PNG · Maximum 10 MB</small>

              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                onChange={handleFileChange}
              />

              {warrantyFile && (
                <div className="selected-warranty-file">
                  <span>📎 {warrantyFile.name}</span>

                  <button
                    type="button"
                    onClick={() => setWarrantyFile(null)}
                  >
                    Remove
                  </button>
                </div>
              )}

            </div>
          </div>

          <div className="form-actions full-width">

            <button
              type="button"
              className="cancel-product-btn"
              onClick={() => navigate("/warranties/all")}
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
