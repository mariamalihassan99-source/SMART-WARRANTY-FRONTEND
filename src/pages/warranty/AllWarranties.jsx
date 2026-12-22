
import { useEffect, useState } from "react";
import {
  getAllWarranties,
  deleteWarranty
} from "../../services/warrantyService";
import { Link } from "react-router";
import "../../styles/Warranties.css";

const BACKEND_URL = import.meta.env.VITE_BACK_END_SERVER_URL;

const AllWarranties = () => {
  const [warranties, setWarranties] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchWarranties = async () => {
      try {
        const response = await getAllWarranties();
        setWarranties(response);
      } catch (error) {
        console.error("Error fetching warranties:", error);
      }
    };

    fetchWarranties();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this warranty?"
    );

    if (!confirmDelete) return;

    try {
      await deleteWarranty(id);
      setWarranties((prev) =>
        prev.filter((w) => w._id !== id)
      );
    } catch (error) {
      console.error("Error deleting warranty:", error);
    }
  };

  // Convert document path to deployed backend URL
  const getDocumentUrl = (documentUrl) => {
    if (!documentUrl) return "";

    if (documentUrl.startsWith("http://localhost:3000")) {
      return documentUrl.replace(
        "http://localhost:3000",
        BACKEND_URL
      );
    }

    if (documentUrl.startsWith("http")) {
      return documentUrl;
    }

    return `${BACKEND_URL}${documentUrl}`;
  };

  const filteredWarranties = warranties.filter((warranty) =>
    warranty.warrantyProvider?.toLowerCase().includes(search.toLowerCase()) ||
    warranty.productId?.productName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>My Warranties</h1>
          <p>Manage and track your product warranties.</p>
        </div>

        <Link to="/warranties" className="add-product-btn">
          + Add Warranty
        </Link>
      </div>

      <div className="products-content">

        <div className="products-toolbar">
          <input
            type="text"
            placeholder="Search by provider or product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span>{filteredWarranties.length} warranties</span>
        </div>

        {filteredWarranties.length === 0 ? (
          <div className="empty-products">
            <h3>No warranties found</h3>
            <p>Add a warranty to start tracking your products.</p>
          </div>
        ) : (
          <div className="products-table-container">

            <table className="products-table">

              <thead>
                <tr>
                  <th>Product</th>
                  <th>Warranty Provider</th>
                  <th>Start Date</th>
                  <th>Expiry Date</th>
                  <th>Duration</th>
                  <th>Document</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredWarranties.map((warranty) => (
                  <tr key={warranty._id}>

                    <td className="product-name">
                      {warranty.productId?.productName || "Product"}
                    </td>

                    <td>{warranty.warrantyProvider}</td>

                    <td>
                      {warranty.startDate
                        ? new Date(warranty.startDate).toLocaleDateString()
                        : "-"}
                    </td>

                    <td>
                      {warranty.expiryDate
                        ? new Date(warranty.expiryDate).toLocaleDateString()
                        : "-"}
                    </td>

                    <td>
                      {warranty.duration} {warranty.durationUnit}
                    </td>

                    <td>
                      {warranty.warrantyDocument ? (
                        <div className="warranty-document-actions">

                          <a
                            href={getDocumentUrl(warranty.warrantyDocument)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="view-document-btn"
                          >
                            View
                          </a>

                          <a
                            href={getDocumentUrl(warranty.warrantyDocument)}
                            download
                            className="download-document-btn"
                          >
                            Download
                          </a>

                        </div>
                      ) : (
                        <span className="no-document">
                          No Document
                        </span>
                      )}
                    </td>

                    <td>
                      <div className="warranty-actions">

                        <Link
                          to={`/warranties/edit/${warranty._id}`}
                          className="edit-product-btn"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => handleDelete(warranty._id)}
                          className="delete-product-btn"
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </div>
    </div>
  );
};

export default AllWarranties;
