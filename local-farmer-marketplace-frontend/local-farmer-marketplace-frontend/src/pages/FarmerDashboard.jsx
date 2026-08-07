import React from "react";
import { Link } from "react-router-dom";


function FarmerDashboard() {


    return (


        <div className="container mt-5">


            <h2 className="text-center mb-4">

                Farmer Dashboard

            </h2>





            <div className="row g-4">





                {/* My Products */}

                <div className="col-md-4">


                    <div className="card shadow p-4 text-center">


                        <h4>
                            My Products
                        </h4>


                        <p>
                            Manage your farming products
                        </p>



                        <Link

                            to="/my-products"

                            className="btn btn-success"

                        >

                            View Products

                        </Link>


                    </div>


                </div>







                {/* Add Product */}

                <div className="col-md-4">


                    <div className="card shadow p-4 text-center">


                        <h4>
                            Add Product
                        </h4>


                        <p>
                            Add new products for customers
                        </p>



                        <Link

                            to="/add-product"

                            className="btn btn-primary"

                        >

                            Add Product

                        </Link>


                    </div>


                </div>








                {/* Orders */}

                <div className="col-md-4">


                    <div className="card shadow p-4 text-center">


                        <h4>
                            Customer Orders
                        </h4>


                        <p>
                            Accept and manage orders
                        </p>



                        <Link

                            to="/farmer-orders"

                            className="btn btn-warning"

                        >

                            View Orders

                        </Link>


                    </div>


                </div>






            </div>



        </div>


    );


}


export default FarmerDashboard;