import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../api/AxiosConfig";


function EditProduct() {


    const { id } = useParams();

    const navigate = useNavigate();


    const [product, setProduct] = useState({

        name: "",
        category: "",
        price: "",
        quantity: "",
        imageUrl: ""

    });




    useEffect(() => {

        fetchProduct();

    }, []);





    const fetchProduct = async () => {

        try {

            const response = await API.get(
                `/products/${id}`
            );


            setProduct(response.data);


        }
        catch(error){

            console.log(error);

        }

    };






    const handleChange = (e) => {

        setProduct({

            ...product,

            [e.target.name]: e.target.value

        });

    };






    const handleSubmit = async (e) => {

        e.preventDefault();


        try {


            await API.put(

                `/products/${id}`,

                product

            );



            alert(
                "Product Updated Successfully"
            );



            navigate("/my-products");



        }
        catch(error){

            console.log(error);

            alert(
                "Update Failed"
            );

        }

    };







    return (

        <div className="container mt-5">


            <div className="card shadow p-4">


                <h2 className="text-center mb-4">

                    Edit Product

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

                        Update Product

                    </button>



                </form>



            </div>


        </div>

    );

}


export default EditProduct;