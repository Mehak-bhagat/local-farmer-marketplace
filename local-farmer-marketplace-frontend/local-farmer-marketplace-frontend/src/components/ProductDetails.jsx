import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);


    useEffect(() => {

        fetch(`http://localhost:8080/products/${id}`)
            .then(response => response.json())
            .then(data => setProduct(data))
            .catch(error => console.log(error));

    }, [id]);


    if (!product) {
        return <h2>Loading...</h2>;
    }


    return (

        <div>

            <h1>{product.name}</h1>

            <p>
                Price: ₹{product.price}
            </p>

            <p>
                Quantity: {product.quantity}
            </p>

            <p>
                Description: {product.description}
            </p>

        </div>

    );
}

export default ProductDetails;