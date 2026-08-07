import React, { useEffect, useState } from "react";
import API from "../api/AxiosConfig";
import { useCart } from "../context/CartContext";

function ProductList() {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

    const { addToCart } = useCart();

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {

        try {

            const response = await API.get("/products");

            setProducts(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load products.");

        }

    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="container mt-4">

            <h2 className="text-center mb-4">
                Fresh Farm Products
            </h2>

            <input
                type="text"
                className="form-control mb-4"
                placeholder="Search by product or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="row">

                {filteredProducts.map((product) => (

                    <div
                        className="col-md-4 mb-4"
                        key={product.id}
                    >

                        <div className="card h-100 shadow">

                            <img
                                src={
                                    product.imageUrl ||
                                    "https://via.placeholder.com/300x200"
                                }
                                className="card-img-top"
                                alt={product.name}
                                style={{
                                    height: "220px",
                                    objectFit: "cover"
                                }}
                            />

                            <div className="card-body">

                                <h5>{product.name}</h5>

                                <p>
                                    <strong>Category:</strong> {product.category}
                                </p>

                                <p>
                                    <strong>Price:</strong> ₹{product.price}
                                </p>

                                <p>
                                    <strong>Available:</strong> {product.quantity}
                                </p>

                                <button
                                    className="btn btn-success w-100"
                                    onClick={() => {
                                        addToCart(product);
                                        alert("Added to Cart");
                                    }}
                                >
                                    Add to Cart
                                </button>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default ProductList;