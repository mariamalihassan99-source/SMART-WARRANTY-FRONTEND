
import React, { useEffect, useState } from "react";
import {
    getAllMaintenance,
    deleteMaintenance
} from "../../services/maintenanceService";
import { Link } from "react-router";
import "../../styles/Maintenance.css";

const AllMaintenance = () => {
    const [maintenanceRecords, setMaintenanceRecords] = useState([]);

    const fetchMaintenance = async () => {
        try {
            const response = await getAllMaintenance();
            setMaintenanceRecords(response.data);
        } catch (error) {
            console.error("Error fetching maintenance records:", error);
        }
    };

    useEffect(() => {
        fetchMaintenance();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this maintenance record?"
        );

        if (!confirmDelete) return;

        try {
            await deleteMaintenance(id);
            fetchMaintenance();
        } catch (error) {
            console.error("Error deleting maintenance record:", error);
        }
    };

    return (
        <div className="maintenance-page">

            <div className="page-header">
                <div>
                    <h1>Maintenance</h1>
                    <p>Manage your product maintenance records.</p>
                </div>
            </div>

            <div className="maintenance-card">
                <table className="maintenance-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Issue Description</th>
                            <th>Maintenance Date</th>
                            <th>Repair Cost</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {maintenanceRecords.length > 0 ? (
                            maintenanceRecords.map((record) => (
                                <tr key={record._id}>
                                    <td>
                                        {record.productId?.productName || "Product"}
                                    </td>

                                    <td>{record.issueDescription}</td>

                                    <td>
                                        {new Date(record.maintenanceDate).toLocaleDateString()}
                                    </td>

                                    <td>
                                        {record.repairCost != null
                                            ? `BHD ${Number(record.repairCost).toFixed(3)}`
                                            : "N/A"}
                                    </td>

                                    <td>
                                        <span className={`maintenance-status ${record.status?.toLowerCase()}`}>
                                            {record.status}
                                        </span>
                                    </td>

                                    <td>
                                        <Link
                                            to={`/maintenance/edit/${record._id}`}
                                            className="secondary-button"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() => handleDelete(record._id)}
                                            className="delete-button"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="maintenance-empty">
                                    No maintenance records found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default AllMaintenance;
