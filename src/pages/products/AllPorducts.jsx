

import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { getAllProducts } from "../../services/productServices";

const AllProducts = () => {
  const [products, setProducts] = useState([]);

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

  return (
    <div>
      <h2>All Products</h2>

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <ul>
          {products.map((product) => (
            <li key={product._id}>
              {product.productName} - {product.brand} - {product.category}
              - ${product.price} - {product.purchaseDate} - {product.vendor}
              - {product.serialNumber}
              <Link to={`/products/edit/${product._id}`}>Edit</Link>
            </li>
            
          ))}
        </ul>
      )}
    </div>
  );
};

export default AllProducts;
