


import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  getAllReceipts,
  deleteReceiptById
} from "../../services/receiptServices";
import "../../styles/Receipts.css";

const AllReceipts = () => {
  const [receipts, setReceipts] = useState([]);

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

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>My Receipts</h1>
          <p>View and manage your product purchase receipts.</p>
        </div>

        <Link to="/receipts/create" className="add-product-btn">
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
                    src={`http://localhost:3000${receipt.imageUrl}`}
                    alt="Purchase receipt"
                    className="receipt-image"
                  />
                ) : (
                  <div className="receipt-no-image">
                    No Image Available
                  </div>
                )}
              </div>

              <div className="receipt-details">

                <h3>
                  {receipt.product?.productName || "Receipt"}
                </h3>

                <p>
                  <strong>Purchase Date:</strong>{" "}
                  {receipt.purchaseDate
                    ? new Date(receipt.purchaseDate).toLocaleDateString()
                    : "N/A"}
                </p>

                <p>
                  <strong>Warranty Expiration:</strong>{" "}
                  {receipt.warrantyExpiration
                    ? new Date(receipt.warrantyExpiration).toLocaleDateString()
                    : "N/A"}
                </p>

                <p>
                  <strong>Scan Status:</strong>{" "}
                  <span className="receipt-status">
                    {receipt.scanStatus || "Pending"}
                  </span>
                </p>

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
