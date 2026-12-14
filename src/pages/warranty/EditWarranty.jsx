

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  getWarrantyById,
  updateWarranty
} from "../../services/warrantyService";
import "../../styles/Products.css";
/// Edit Warranty Page
const EditWarranty = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [warrantyData, setWarrantyData] = useState({
    productId: "",
    warrantyProvider: "",
    startDate: "",
    duration: "",
    durationUnit: "Months",
    expiryDate: ""
  });

  useEffect(() => {
    const fetchWarranty = async () => {
      try {
        const data = await getWarrantyById(id);

        setWarrantyData({
          productId: data.productId?._id || data.productId || "",
          warrantyProvider: data.warrantyProvider || "",
          startDate: data.startDate
            ? data.startDate.substring(0, 10)
            : "",
          duration: data.duration || "",
          durationUnit: data.durationUnit || "Months",
          expiryDate: data.expiryDate
            ? data.expiryDate.substring(0, 10)
            : ""
        });
      } catch (error) {
        console.error("Error fetching warranty:", error);
      }
    };

    fetchWarranty();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setWarrantyData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateWarranty(id, warrantyData);
      alert("Warranty updated successfully!");
      navigate("/warranties/All");
    } catch (error) {
      console.error("Error updating warranty:", error);
      alert("Failed to update warranty.");
    }
  };

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>Edit Warranty</h1>
          <p>Update your warranty information.</p>
        </div>
      </div>

      <div className="create-product-card">

        <div className="form-heading">
          <h2>Warranty Information</h2>
          <p>Make changes to your registered warranty.</p>
        </div>

        <form onSubmit={handleSubmit} className="product-form">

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

          <div className="form-actions full-width">
            <button
              type="button"
              className="cancel-product-btn"
              onClick={() => navigate("/warranties/All")}
            >
              Cancel
            </button>

            <button type="submit" className="save-product-btn">
              Update Warranty
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EditWarranty;
