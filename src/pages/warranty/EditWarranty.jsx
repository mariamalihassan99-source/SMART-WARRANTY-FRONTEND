

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import {
  getWarrantyById,
  updateWarranty
} from "../../services/warrantyService";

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
      alert("Warranty updated successfully");
      navigate("/warranties/all");
    } catch (error) {
      console.error("Error updating warranty:", error);
      alert("Failed to update warranty");
    }
  };

  return (
    <div>
      <h2>Edit Warranty</h2>

      <form onSubmit={handleSubmit}>
        <label>Warranty Provider</label>
        <input
          type="text"
          name="warrantyProvider"
          value={warrantyData.warrantyProvider}
          onChange={handleChange}
          required
        />

        <label>Start Date</label>
        <input
          type="date"
          name="startDate"
          value={warrantyData.startDate}
          onChange={handleChange}
          required
        />

        <label>Duration</label>
        <input
          type="number"
          name="duration"
          value={warrantyData.duration}
          onChange={handleChange}
          min="1"
          required
        />

        <label>Duration Unit</label>
        <select
          name="durationUnit"
          value={warrantyData.durationUnit}
          onChange={handleChange}
        >
          <option value="Months">Months</option>
          <option value="Years">Years</option>
        </select>

        <label>Expiry Date</label>
        <input
          type="date"
          name="expiryDate"
          value={warrantyData.expiryDate}
          onChange={handleChange}
          required
        />

        <button type="submit">Update Warranty</button>
      </form>
    </div>
  );
};

export default EditWarranty;
