

import React, { useEffect, useState } from "react";
import { getAllReceipts, deleteReceiptById } from "../../services/receiptServices";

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
    try {
      await deleteReceiptById(id);
      setReceipts(receipts.filter(r => r._id !== id));
    } catch (error) {
      console.error("Error deleting receipt:", error);
    }
  };

  return (
    <div>
      <h1>All Receipts</h1>

      {receipts.length === 0 ? (
        <p>No receipts found.</p>
      ) : (
        receipts.map((receipt) => (
          <div key={receipt._id}>
            <h3>
              {receipt.product?.productName || "Receipt"}
            </h3>

            <img
              src={`http://localhost:3000${receipt.imageUrl}`}
              alt="Receipt"
              width="250"
            />
            <p>Purchase Date: {receipt.purchaseDate || "N/A"}</p>
            <p>Warranty Expiration: {receipt.warrantyExpiration || "N/A"}</p>
            <p>Scan Status: {receipt.scanStatus || "Pending"}</p>
            <a href={`/receipts/edit/${receipt._id}`}>
              <button>Edit</button>
            </a>
            <button onClick={() => handleDelete(receipt._id)}>Delete</button>
          </div>
          
        ))
      )}
    </div>
  );
};

export default AllReceipts;
