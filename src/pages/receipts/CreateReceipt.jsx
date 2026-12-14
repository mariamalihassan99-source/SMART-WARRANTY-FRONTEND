


import { useEffect, useState } from "react";
import { createReceipt } from "../../services/receiptServices";
import { getAllProducts } from "../../services/productServices";
import { useNavigate } from "react-router";
import "../../styles/Receipts.css";

const CreateReceipt = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [receiptImage, setReceiptImage] = useState(null);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("product", productId);
    formData.append("receiptImage", receiptImage);

    try {
      await createReceipt(formData);
      alert("Receipt uploaded successfully!");
      navigate("/receipts/all");
    } catch (error) {
      console.error("Error uploading receipt:", error);
      alert("Failed to upload receipt");
    }
  };

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>Upload Receipt</h1>
          <p>Keep your purchase receipts organized in one place.</p>
        </div>
      </div>

      <div className="create-product-card">

        <div className="form-heading">
          <h2>Receipt Information</h2>
          <p>Select a product and upload its purchase receipt.</p>
        </div>

        <form onSubmit={handleSubmit} className="product-form">

          <div className="form-group full-width">
            <label>Select Product</label>

            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              required
            >
              <option value="">Choose Product</option>

              {products.map((product) => (
                <option key={product._id} value={product._id}>
                  {product.productName} - {product.brand}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group full-width">
            <label>Upload Receipt Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setReceiptImage(e.target.files[0])}
              required
            />

            <p className="upload-hint">
              Select an image of your purchase receipt.
            </p>
          </div>

          {receiptImage && (
            <div className="selected-file full-width">
              <span>Selected file:</span>
              <p>{receiptImage.name}</p>
            </div>
          )}

          <div className="form-actions full-width">
            <button
              type="button"
              className="cancel-product-btn"
              onClick={() => navigate("/receipts/all")}
            >
              Cancel
            </button>

            <button type="submit" className="save-product-btn">
              Upload Receipt
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateReceipt;
