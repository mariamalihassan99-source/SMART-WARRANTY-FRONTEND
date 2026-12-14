

import { useEffect, useState } from "react";
import { createReceipt } from "../../services/receiptServices";
import { getAllProducts } from "../../services/productServices";
import { useNavigate } from "react-router";

const CreateReceipt = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [receiptImage, setReceiptImage] = useState(null);

  // Get All Products
  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await getAllProducts(token);

      console.log("Products:", response.data);
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  fetchProducts();
}, []);

  // Upload Receipt
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("product", productId);
    formData.append("receiptImage", receiptImage);

    try {
      await createReceipt(formData);
      alert("Receipt uploaded successfully!");
      navigate("/receipts/all");
    } catch (error) {
      console.error("Error uploading receipt:", error);
      alert("Failed to upload receipt");
    }
  };

  return (
    <div>
      <h2>Upload Receipt</h2>

      <form onSubmit={handleSubmit}>
        <label>Select Product</label>

        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
        >
          <option value="">Choose Product</option>

          {products.map((product) => (
            <option key={product._id} value={product._id}>
              {product.productName} - {product.brand}
            </option>
          ))}
        </select>

        <label>Upload Receipt Image</label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setReceiptImage(e.target.files[0])}
          required
        />

        <button type="submit">Upload Receipt</button>
      </form>
    </div>
  );
};

export default CreateReceipt;
