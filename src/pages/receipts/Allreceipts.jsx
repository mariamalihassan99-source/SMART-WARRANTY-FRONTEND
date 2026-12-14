
import React, { useEffect, useState } from "react";
import { getAllReceipts } from "../../services/receiptServices";
const Allreceipts = () => {
    const [receipts, setReceipts] = useState([]);
    useEffect(() => {
        const fetchAllReceipts = async () => {
            const data = await getAllReceipts();
            setReceipts(data);
        };
        fetchAllReceipts();
    }, []);
    return (
        <div>
            <h1>All Receipts</h1>
            <ul>
                {receipts.map((receipt) => (
                    <li key={receipt._id}>{receipt.title}</li>
                ))}
            </ul>
        </div>
    );
};

export default Allreceipts;