
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {
    getMaintenanceById,
    updateMaintenance
} from "../../services/maintenanceService";
import "../../styles/Maintenance.css";

const EditMaintenance = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        productId: "",
        issueDescription: "",
        maintenanceDate: "",
        repairCost: "",
        status: "Pending"
    });

    useEffect(() => {
        const fetchMaintenance = async () => {
            try {
                const response = await getMaintenanceById(id);
                const data = response.data;

                setFormData({
                    productId: data.productId?._id || data.productId || "",
                    issueDescription: data.issueDescription || "",
                    maintenanceDate: data.maintenanceDate
                        ? data.maintenanceDate.split("T")[0]
                        : "",
                    repairCost: data.repairCost ?? "",
                    status: data.status || "Pending"
                });

            } catch (error) {
                console.error("Failed to fetch maintenance record:", error);
            }
        };

        fetchMaintenance();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await updateMaintenance(id, {
                ...formData,
                repairCost: Number(formData.repairCost)
            });

            alert("Maintenance record updated successfully!");
            navigate("/maintenance/all");

        } catch (error) {
            console.error("Failed to update maintenance record:", error);
            alert(error.response?.data?.error || "Failed to update maintenance record.");
        }
    };

    return (
        <div className="maintenance-page">

            <div className="page-header">
                <h1>Edit Maintenance</h1>
                <p>Update your maintenance record.</p>
            </div>

            <form className="maintenance-form" onSubmit={handleSubmit}>

                <label>Product ID</label>
                <input
                    type="text"
                    name="productId"
                    value={formData.productId}
                    onChange={handleChange}
                    required
                />

                <label>Issue Description</label>
                <textarea
                    name="issueDescription"
                    value={formData.issueDescription}
                    onChange={handleChange}
                    placeholder="Describe the maintenance issue"
                    required
                />

                <label>Maintenance Date</label>
                <input
                    type="date"
                    name="maintenanceDate"
                    value={formData.maintenanceDate}
                    onChange={handleChange}
                    required
                />

                <label>Repair Cost (BD)</label>
                <input
                    type="number"
                    name="repairCost"
                    value={formData.repairCost}
                    onChange={handleChange}
                    min="0"
                    required
                />

                <label>Status</label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                </select>

                <button type="submit" className="primary-button">
                    Update Maintenance
                </button>

            </form>
        </div>
    );
};

export default EditMaintenance;
