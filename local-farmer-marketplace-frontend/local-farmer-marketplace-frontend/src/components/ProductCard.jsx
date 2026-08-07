import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {

    const { addToCart } = useContext(CartContext);
    const navigate = useNavigate();

    const handleBuyNow = () => {
        addToCart(product);
        navigate("/checkout");
    };

    return (

        <div className="card shadow h-100 border-0">

            <img
                src={
                    product.imageUrl
                        ? product.imageUrl
                        : "https://via.placeholder.com/300"
                }
                className="card-img-top rounded-top"
                alt={product.name}
                style={{
                    height: "220px",
                    objectFit: "cover"
                }}
            />

            <div className="card-body">

                <h5 className="card-title text-success">
                    {product.name}
                </h5>

                <p className="text-muted">
                    {product.description}
                </p>

                <h5>
                    ₹{product.price}
                </h5>

                <p>
                    Available: {product.quantity}
                </p>

                <button
                    className="btn btn-primary w-100 mb-2"
                    onClick={() => addToCart(product)}
                >
                    🛒 Add To Cart
                </button>

                <button
                    className="btn btn-success w-100"
                    onClick={handleBuyNow}
                >
                    Buy Now
                </button>

            </div>

        </div>

    );

}

export default ProductCard;