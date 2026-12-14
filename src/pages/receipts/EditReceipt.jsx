
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  getReceiptById,
  updateReceiptById,
  deleteReceiptById
} from "../../services/receiptServices";
import { getAllProducts } from "../../services/productServices";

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

        setProductId(receiptData.product?._id || receiptData.product || "");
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
      formData.append("receiptImage", receiptImage);
    }

    try {
      await updateReceiptById(id, formData);
      alert("Receipt updated successfully!");
      navigate("/receipts/all");
    } catch (error) {
      console.error("Error updating receipt:", error);
      alert("Failed to update receipt");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this receipt?");

    if (!confirmDelete) return;

    try {
      await deleteReceiptById(id);
      alert("Receipt deleted successfully!");
      navigate("/receipts/all");
    } catch (error) {
      console.error("Error deleting receipt:", error);
      alert("Failed to delete receipt");
    }
  };

  if (!receipt) {
    return <p>Loading receipt...</p>;
  }

  return (
    <div>
      <h2>Edit Receipt</h2>

      <form onSubmit={handleSubmit}>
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

        <label>Extracted Text</label>
        <textarea
          value={extractedText}
          onChange={(e) => setExtractedText(e.target.value)}
        />

        <label>Scan Status</label>
        <select
          value={scanStatus}
          onChange={(e) => setScanStatus(e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Failed">Failed</option>
        </select>

        <p>Current Receipt:</p>
        <img
          src={`http://localhost:3000${receipt.imageUrl}`}
          alt="Receipt"
          width="250"
        />

        <label>Upload New Receipt Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setReceiptImage(e.target.files[0])}
        />

        <button type="submit">Update Receipt</button>
      </form>

      <button type="button" onClick={handleDelete}>
        Delete Receipt
      </button>
    </div>
  );
};

export default EditReceipt;
