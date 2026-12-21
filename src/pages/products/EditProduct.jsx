
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {
  getProductById,
  updateProduct,
  deleteProduct
} from "../../services/productServices";
import "../../styles/Products.css";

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

  const [productImage, setProductImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return "";

    return imageUrl.startsWith("http")
      ? imageUrl
      : `http://localhost:3000${imageUrl}`;
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await getProductById(id, token);

        const product = response.data;

        setProductData({
          productName: product.productName || "",
          brand: product.brand || "",
          category: product.category || "",
          price: product.price ?? "",
          purchaseDate: product.purchaseDate
            ? new Date(product.purchaseDate).toISOString().split("T")[0]
            : "",
          vendor: product.vendor || "",
          serialNumber: product.serialNumber || ""
        });

        setImagePreview(getImageUrl(product.imageUrl));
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

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      Object.entries(productData).forEach(([key, value]) => {
        formData.append(key, value);
      });

      if (productImage) {
        formData.append("productImage", productImage);
      }

      await updateProduct(id, formData, token);

      alert("Product updated successfully!");
      navigate("/products/all");
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Failed to update product.");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");
      await deleteProduct(id, token);

      alert("Product deleted successfully!");
      navigate("/products/all");
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product.");
    }
  };

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>Edit Product</h1>
          <p>Update your product information.</p>
        </div>
      </div>

      <div className="create-product-card">

        <div className="form-heading">
          <h2>Product Information</h2>
          <p>Make changes to your registered product.</p>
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

            <button
              type="button"
              className="delete-product-btn"
              onClick={handleDelete}
            >
              Delete Product
            </button>

            <button type="submit" className="save-product-btn">
              Update Product
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default EditProduct;
