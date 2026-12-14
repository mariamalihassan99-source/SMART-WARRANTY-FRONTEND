


import { useEffect, useState } from "react";
import { getAllWarranties } from "../../services/warrantyService";
import { Link } from "react-router";

const AllWarranty = () => {
    const [warranties, setWarranties] = useState([]);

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

    return (
        <div>
            <h1>All Warranties</h1>

            <ul>
                {warranties.map((warranty) => (
                    <li key={warranty._id}>
                        {warranty.warrantyProvider} - {warranty.expiryDate}
                        <Link to={`/warranties/edit/${warranty._id}`}>Edit</Link>
                        <Link to={`/warranties/delete/${warranty._id}`}>Delete</Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default AllWarranty;
