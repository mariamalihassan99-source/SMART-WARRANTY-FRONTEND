
import React, { useState, useEffect } from "react";
import { createMaintenance } from "../../services/maintenanceService";
import axios from "axios";
import { useNavigate } from "react-router";
import "../../styles/Maintenance.css";
function CreateMaintenance() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        productId: "",
        issueDescription: "",
        maintenanceDate: "",
        repaireCost: "",
        status: "Pending"
    });

    useEffect(() => {
        const getProducts = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${import.meta.env.VITE_BACK_END_SERVER_URL}/products`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setProducts(response.data);
            } catch (error) {
                console.error(error);
            }
        };

        getProducts();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await createMaintenance({
                ...formData,
                repairCost: Number(formData.repairCost)
            });

            alert("Maintenance record created successfully!");
            navigate("/maintenance/all");

            setFormData({
                productId: "",
                issueDescription: "",
                maintenanceDate: "",
                repairCost: "",
                status: "Pending"
            });
        } catch (error) {
            console.log("Backend error:", error.response?.data);
            alert(error.response?.data?.error || "Failed to create maintenance record.");
        }
    };

    return (
        <div className="maintenance-page">
            <div className="page-header">
                <h1>Add Maintenance</h1>
                <p>Record a maintenance issue for your product.</p>
            </div>

            <form className="maintenance-form" onSubmit={handleSubmit}>

                <label>Product</label>
                <select
                    name="productId"
                    value={formData.productId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Product</option>

                    {products.map((product) => (
                        <option key={product._id} value={product._id}>
                            {product.productName}
                        </option>
                    ))}
                </select>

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
                    placeholder="Enter repair cost"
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
                    Add Maintenance
                </button>

            </form>
        </div>
    );
}

export default CreateMaintenance;
