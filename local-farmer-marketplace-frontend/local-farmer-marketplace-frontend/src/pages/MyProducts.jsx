import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/AxiosConfig";
import { AuthContext } from "../context/AuthContext";


function MyProducts() {

    const { user } = useContext(AuthContext);

    const navigate = useNavigate();

    const [products, setProducts] = useState([]);



    useEffect(() => {

        if(user){

            fetchProducts();

        }

    }, [user]);





    const fetchProducts = async () => {

        try {

            const response = await API.get(
                `/products/farmer/${user.id}`
            );


            setProducts(response.data);


        }
        catch(error){

            console.log(error);

        }

    };





    const deleteProduct = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );


        if(!confirmDelete){
            return;
        }


        try {


            await API.delete(
                `/products/${id}`
            );


            alert(
                "Product Deleted Successfully"
            );


            fetchProducts();


        }
        catch(error){

            console.log(error);

            alert(
                "Delete failed"
            );

        }

    };





    if(!user){

        return (

            <h4 className="text-center mt-5">

                Please Login First

            </h4>

        );

    }





    return (

        <div className="container mt-5">


            <h2 className="text-center mb-4">

                My Products

            </h2>



            <div className="row">


                {
                    products.length === 0 ? (

                        <h5 className="text-center">

                            No Products Added Yet

                        </h5>


                    ) : (


                        products.map((product)=>(


                            <div 
                                className="col-md-4 mb-4"
                                key={product.id}
                            >


                                <div className="card shadow p-3">


                                    <img

                                        src={
                                            product.imageUrl ||
                                            "https://via.placeholder.com/300"
                                        }

                                        className="card-img-top"

                                        height="200"

                                        alt={product.name}

                                    />



                                    <div className="card-body">


                                        <h4>

                                            {product.name}

                                        </h4>



                                        <p>

                                            Category: {product.category}

                                        </p>



                                        <p>

                                            Price: ₹{product.price}

                                        </p>



                                        <p>

                                            Quantity: {product.quantity}

                                        </p>



                                        <button

                                            className="btn btn-danger me-2"

                                            onClick={() =>
                                                deleteProduct(product.id)
                                            }

                                        >

                                            Delete

                                        </button>




                                        <button

                                            className="btn btn-primary"

                                            onClick={() =>
                                                navigate(
                                                    `/edit-product/${product.id}`
                                                )
                                            }

                                        >

                                            Edit

                                        </button>



                                    </div>


                                </div>


                            </div>


                        ))

                    )

                }


            </div>


        </div>

    );

}


export default MyProducts;