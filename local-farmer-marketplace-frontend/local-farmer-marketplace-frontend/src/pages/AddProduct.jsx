import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/AxiosConfig";
import { AuthContext } from "../context/AuthContext";


function AddProduct() {

    const navigate = useNavigate();

    const { user } = useContext(AuthContext);


    const [product, setProduct] = useState({

        name: "",
        category: "",
        price: "",
        quantity: "",
        imageUrl: ""

    });



    const handleChange = (e) => {

        setProduct({

            ...product,

            [e.target.name]: e.target.value

        });

    };




    const handleSubmit = async (e) => {

        e.preventDefault();


        try {


            await API.post(

                `/products/farmer/${user.id}`,

                product

            );



            alert(
                "Product Added Successfully"
            );



            navigate("/my-products");



        } 
        catch(error) {


            console.log(
                error.response?.data || error.message
            );


            alert(
                "Failed to add product"
            );


        }


    };





    if(!user) {


        return (

            <h4 className="text-center mt-5">

                Please Login First

            </h4>

        );

    }





    return (


        <div className="container mt-5">


            <div className="card shadow p-4">



                <h2 className="text-center mb-4">

                    Add New Product

                </h2>




                <form onSubmit={handleSubmit}>


                    <div className="mb-3">

                        <label>
                            Product Name
                        </label>


                        <input

                            type="text"

                            name="name"

                            className="form-control"

                            value={product.name}

                            onChange={handleChange}

                            required

                        />


                    </div>





                    <div className="mb-3">

                        <label>
                            Category
                        </label>


                        <input

                            type="text"

                            name="category"

                            className="form-control"

                            value={product.category}

                            onChange={handleChange}

                            required

                        />


                    </div>





                    <div className="mb-3">

                        <label>
                            Price
                        </label>


                        <input

                            type="number"

                            name="price"

                            className="form-control"

                            value={product.price}

                            onChange={handleChange}

                            required

                        />


                    </div>





                    <div className="mb-3">

                        <label>
                            Quantity
                        </label>


                        <input

                            type="number"

                            name="quantity"

                            className="form-control"

                            value={product.quantity}

                            onChange={handleChange}

                            required

                        />


                    </div>





                    <div className="mb-3">

                        <label>
                            Image URL
                        </label>


                        <input

                            type="text"

                            name="imageUrl"

                            className="form-control"

                            value={product.imageUrl}

                            onChange={handleChange}

                        />


                    </div>





                    <button

                        type="submit"

                        className="btn btn-success w-100"

                    >

                        Add Product

                    </button>



                </form>



            </div>



        </div>


    );

}


export default AddProduct;