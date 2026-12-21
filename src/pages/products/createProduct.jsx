
import React, { useState } from "react";
import { createProduct } from "../../services/productServices";
import { useNavigate } from "react-router";
import "../../styles/Products.css";

const CreateProduct = () => {
  const navigate = useNavigate();

  const [productData, setProductData] = useState({
    productName: "",
    brand: "",
    category: "",
    price: "",
    purchaseDate: "",
    vendor: "",
    serialNumber: "",
  });

  const [productImage, setProductImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProductData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    setProductImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      const formData = new FormData();

      Object.entries(productData).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (productImage) {
        formData.append("productImage", productImage);
      }

      await createProduct(formData, token);

      alert("Product created successfully!");
      navigate("/products/all");

    } catch (error) {
      console.log("Backend response:", error.response?.data);
      alert("Failed to create product.");
    }
  };

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>Add New Product</h1>
          <p>Register a product to start tracking its warranty.</p>
        </div>
      </div>

      <div className="create-product-card">

        <div className="form-heading">
          <h2>Product Information</h2>
          <p>Enter your product details below.</p>
        </div>

        <form onSubmit={handleSubmit} className="product-form">

          <div className="form-group full-width">
            <label>Product Image (Optional)</label>

            <div className="product-upload-box">

              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Product preview"
                  className="product-upload-preview"
                />
              ) : (
                <div className="product-upload-placeholder">
                  <span>📷</span>
                  <p>Choose a product image</p>
                  <small>PNG, JPG or JPEG</small>
                </div>
              )}

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />

            </div>
          </div>

          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              name="productName"
              value={productData.productName}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />
          </div>

          <div className="form-group">
            <label>Brand</label>
            <input
              type="text"
              name="brand"
              value={productData.brand}
              onChange={handleChange}
              placeholder="Enter brand"
              required
            />
          </div>

          <div className="form-group">
            <label>Category</label>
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
          </div>

          <div className="form-group">
            <label>Price (BHD)</label>
            <input
              type="number"
              name="price"
              value={productData.price}
              onChange={handleChange}
              placeholder="Enter product price"
              required
            />
          </div>

          <div className="form-group">
            <label>Purchase Date</label>
            <input
              type="date"
              name="purchaseDate"
              value={productData.purchaseDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Vendor</label>
            <input
              type="text"
              name="vendor"
              value={productData.vendor}
              onChange={handleChange}
              placeholder="Enter store or vendor"
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Serial Number (Optional)</label>
            <input
              type="text"
              name="serialNumber"
              value={productData.serialNumber}
              onChange={handleChange}
              placeholder="Enter serial number"
            />
          </div>

          <div className="form-actions full-width">
            <button
              type="button"
              className="cancel-product-btn"
              onClick={() => navigate("/products/all")}
            >
              Cancel
            </button>

            <button type="submit" className="save-product-btn">
              Create Product
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateProduct;
