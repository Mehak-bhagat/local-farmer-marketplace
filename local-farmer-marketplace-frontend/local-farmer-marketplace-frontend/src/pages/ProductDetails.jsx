import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import { CartContext } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {

    api.get(`/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, [id]);

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  return (

    <div className="details-container">

      <img
        src={
          product.imageUrl ||
          "https://via.placeholder.com/400x300"
        }
        alt={product.name}
      />

      <div className="details">

        <h1>{product.name}</h1>

        <h3>{product.category}</h3>

        <h2>₹ {product.price}</h2>

        <p>
          Available Quantity : {product.quantity}
        </p>

        <button
          onClick={() => addToCart(product)}
        >
          🛒 Add To Cart
        </button>

      </div>

    </div>

  );
}

export default ProductDetails;