
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getAllReceipts,
  deleteReceiptById
} from "../../services/receiptServices";
import "../../styles/Receipts.css";

const AllReceipts = () => {
  const [receipts, setReceipts] = useState([]);

  const BACKEND_URL = import.meta.env.VITE_BACK_END_SERVER_URL;

  // Get correct image URL for deployed website
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return "";

    if (imageUrl.startsWith("http://localhost:3000")) {
      return imageUrl.replace(
        "http://localhost:3000",
        BACKEND_URL
      );
    }

    if (imageUrl.startsWith("http")) {
      return imageUrl;
    }

    return `${BACKEND_URL}${imageUrl}`;
  };

  useEffect(() => {
    const fetchAllReceipts = async () => {
      try {
        const data = await getAllReceipts();
        setReceipts(data);
      } catch (error) {
        console.error("Error fetching receipts:", error);
      }
    };

    fetchAllReceipts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this receipt?"
    );

    if (!confirmDelete) return;

    try {
      await deleteReceiptById(id);

      setReceipts((prevReceipts) =>
        prevReceipts.filter((receipt) => receipt._id !== id)
      );

      alert("Receipt deleted successfully!");
    } catch (error) {
      console.error("Error deleting receipt:", error);
      alert("Failed to delete receipt.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>My Receipts</h1>
          <p>View and manage your product purchase receipts.</p>
        </div>

        <Link
          to="/receipts/createReceipt"
          className="add-product-btn"
        >
          + Upload Receipt
        </Link>
      </div>

      {receipts.length === 0 ? (
        <div className="products-content empty-products">
          <h3>No receipts found</h3>
          <p>Upload your first purchase receipt to get started.</p>
        </div>
      ) : (

        <div className="receipts-grid">

          {receipts.map((receipt) => (

            <div className="receipt-card" key={receipt._id}>

              <div className="receipt-image-container">

                {receipt.imageUrl ? (
                  <img
                    src={getImageUrl(receipt.imageUrl)}
                    alt="Purchase receipt"
                    className="receipt-image"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <div className="receipt-no-image">
                    No Image Available
                  </div>
                )}

              </div>

              <div className="receipt-details">

                <h3>
                  {receipt.productName ||
                    receipt.product?.productName ||
                    "Receipt"}
                </h3>

                <p>
                  <strong>Brand:</strong>{" "}
                  {receipt.brand || receipt.product?.brand || "N/A"}
                </p>

                <p>
                  <strong>Purchase Date:</strong>{" "}
                  {formatDate(receipt.purchaseDate)}
                </p>

                <p>
                  <strong>Price:</strong>{" "}
                  {receipt.price != null
                    ? `BHD ${Number(receipt.price).toFixed(3)}`
                    : "N/A"}
                </p>

                <p>
                  <strong>Serial Number:</strong>{" "}
                  {receipt.serialNumber || "N/A"}
                </p>

                <p>
                  <strong>Warranty Expiration:</strong>{" "}
                  {formatDate(receipt.warrantyExpiration)}
                </p>

                <p>
                  <strong>Scan Status:</strong>{" "}
                  <span
                    className={`receipt-status ${receipt.scanStatus?.toLowerCase()}`}
                  >
                    {receipt.scanStatus || "Pending"}
                  </span>
                </p>

                <div className="receipt-ai-info">
                  <span>✨ Scanned with Gemini AI</span>
                </div>

                <div className="receipt-actions">

                  <Link
                    to={`/receipts/edit/${receipt._id}`}
                    className="edit-product-btn"
                  >
                    Edit
                  </Link>

                  <button
                    className="delete-product-btn"
                    onClick={() => handleDelete(receipt._id)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default AllReceipts;
