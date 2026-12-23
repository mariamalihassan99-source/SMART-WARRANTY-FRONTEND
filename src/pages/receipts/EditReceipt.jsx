
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  getReceiptById,
  updateReceiptById,
  deleteReceiptById
} from "../../services/receiptServices";
import { getAllProducts } from "../../services/productServices";
import "../../styles/Receipts.css";

const BACKEND_URL = import.meta.env.VITE_BACK_END_SERVER_URL;

const getImageUrl = (imageUrl) => {
  if (!imageUrl) return "";

  if (imageUrl.startsWith("http://localhost:3000")) {
    return imageUrl.replace("http://localhost:3000", BACKEND_URL);
  }

  if (imageUrl.startsWith("http")) {
    return imageUrl;
  }

  return `${BACKEND_URL}${imageUrl}`;
};

const EditReceipt = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [receipt, setReceipt] = useState(null);
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [extractedText, setExtractedText] = useState("");
  const [scanStatus, setScanStatus] = useState("Pending");
  const [receiptImage, setReceiptImage] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const receiptData = await getReceiptById(id);
        const productsData = await getAllProducts(token);

        setReceipt(receiptData);
        setProducts(productsData.data);

        setProductId(
          receiptData.product?._id ||
          receiptData.product ||
          ""
        );

        setExtractedText(receiptData.extractedText || "");
        setScanStatus(receiptData.scanStatus || "Pending");

      } catch (error) {
        console.error("Error fetching receipt:", error);
      }
    };

    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("product", productId);
    formData.append("extractedText", extractedText);
    formData.append("scanStatus", scanStatus);

    if (receiptImage) {
      formData.append("receipt", receiptImage);
    }

    try {
      await updateReceiptById(id, formData);

      alert("Receipt updated successfully!");
      navigate("/receipts/all");

    } catch (error) {
      console.error(
        "Error updating receipt:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.error ||
        error.response?.data?.message ||
        "Failed to update receipt."
      );
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this receipt?"
    );

    if (!confirmDelete) return;

    try {
      await deleteReceiptById(id);

      alert("Receipt deleted successfully!");
      navigate("/receipts/all");

    } catch (error) {
      console.error("Error deleting receipt:", error);
      alert("Failed to delete receipt.");
    }
  };

  if (!receipt) {
    return (
      <div className="products-page">
        <p>Loading receipt...</p>
      </div>
    );
  }

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>Edit Receipt</h1>
          <p>Update your receipt information and image.</p>
        </div>
      </div>

      <div className="create-product-card">

        <div className="form-heading">
          <h2>Receipt Information</h2>
          <p>Manage your uploaded purchase receipt.</p>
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
            <label>Extracted Text</label>

            <textarea
              value={extractedText}
              onChange={(e) => setExtractedText(e.target.value)}
              placeholder="Extracted receipt information..."
              rows="5"
            />
          </div>

          <div className="form-group full-width">
            <label>Scan Status</label>

            <select
              value={scanStatus}
              onChange={(e) => setScanStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Failed">Failed</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label>Current Receipt</label>

            {receipt.imageUrl ? (
              <img
                src={getImageUrl(receipt.imageUrl)}
                alt="Current receipt"
                className="edit-receipt-image"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <p>No receipt image available.</p>
            )}
          </div>

          <div className="form-group full-width">
            <label>Upload New Receipt Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setReceiptImage(e.target.files[0] || null)
              }
            />

            <p className="upload-hint">
              Leave empty if you don't want to replace the current image.
            </p>

            {receiptImage && (
              <p className="selected-file-name">
                Selected: {receiptImage.name}
              </p>
            )}
          </div>

          <div className="form-actions full-width">

            <button
              type="button"
              className="cancel-product-btn"
              onClick={() => navigate("/receipts/all")}
            >
              Cancel
            </button>

            <button
              type="button"
              className="delete-product-btn"
              onClick={handleDelete}
            >
              Delete Receipt
            </button>

            <button type="submit" className="save-product-btn">
              Update Receipt
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default EditReceipt;
