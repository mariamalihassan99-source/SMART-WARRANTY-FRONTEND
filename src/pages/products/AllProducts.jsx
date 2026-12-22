
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllProducts } from "../../services/productServices";
import "../../styles/Products.css";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const BACKEND_URL = import.meta.env.VITE_BACK_END_SERVER_URL;

  // Get correct product image URL
  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return null;

    if (imageUrl.startsWith("http://localhost:3000")) {
      return imageUrl.replace("http://localhost:3000", BACKEND_URL);
    }

    if (imageUrl.startsWith("http")) {
      return imageUrl;
    }

    return `${BACKEND_URL}${imageUrl}`;
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await getAllProducts(token);
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    (product.productName || "").toLowerCase().includes(search.toLowerCase()) ||
    (product.brand || "").toLowerCase().includes(search.toLowerCase()) ||
    (product.category || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-page">

      <div className="products-header">
        <div>
          <h1>My Products</h1>
          <p>Manage all your registered products.</p>
        </div>

        <Link to="/products" className="add-product-btn">
          + Add Product
        </Link>
      </div>

      <div className="products-content">

        <div className="products-toolbar">
          <input
            type="text"
            placeholder="Search by product, brand or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span>{filteredProducts.length} Products</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-products">
            <h3>No products found</h3>
            <p>Try another search or add your first product.</p>
          </div>
        ) : (
          <div className="products-table-container">
            <table className="products-table">

              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product</th>
                  <th>Brand</th>
                  <th>Category</th>
                  <th>Purchase Date</th>
                  <th>Price</th>
                  <th>Vendor</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product._id}>

                    <td>
                      {product.imageUrl ? (
                        <img
                          src={getImageUrl(product.imageUrl)}
                          alt={product.productName}
                          className="product-thumbnail"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="product-image-placeholder">
                          No Image
                        </div>
                      )}
                    </td>

                    <td className="product-name">
                      {product.productName}
                    </td>

                    <td>{product.brand}</td>

                    <td>
                      <span className="category-badge">
                        {product.category}
                      </span>
                    </td>

                    <td>
                      {product.purchaseDate
                        ? new Date(product.purchaseDate).toLocaleDateString()
                        : "N/A"}
                    </td>

                    <td>{product.price} BHD</td>
                    <td>{product.vendor}</td>

                    <td>
                      <Link
                        to={`/products/edit/${product._id}`}
                        className="edit-product-btn"
                      >
                        Edit
                      </Link>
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

export default AllProducts;
