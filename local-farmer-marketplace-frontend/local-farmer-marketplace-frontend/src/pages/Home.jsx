import React from "react";
import { Link } from "react-router-dom";


function Home() {


    return (

        <div>


            {/* Hero Section */}
            <section className="bg-light py-5">


                <div className="container text-center">


                    <h1 className="display-4 fw-bold">

                        Local Farmer Marketplace

                    </h1>



                    <p className="lead mt-3">

                        Buy fresh farm products directly from local farmers.

                    </p>



                    <Link
                        to="/products"
                        className="btn btn-success btn-lg mt-3"
                    >

                        Explore Products

                    </Link>


                </div>


            </section>





            {/* Features Section */}
            <section className="container my-5">


                <div className="row">



                    <div className="col-md-4">

                        <div className="card shadow p-3 text-center">


                            <h4>
                                Fresh Products
                            </h4>


                            <p>
                                Get fresh vegetables, fruits and
                                farm products directly from farmers.
                            </p>


                        </div>

                    </div>





                    <div className="col-md-4">

                        <div className="card shadow p-3 text-center">


                            <h4>
                                Local Farmers
                            </h4>


                            <p>
                                Support local farmers and buy
                                quality products near you.
                            </p>


                        </div>

                    </div>






                    <div className="col-md-4">

                        <div className="card shadow p-3 text-center">


                            <h4>
                                Easy Shopping
                            </h4>


                            <p>
                                Search products, add to cart,
                                and place your order easily.
                            </p>


                        </div>

                    </div>



                </div>


            </section>





            {/* Footer */}
            <footer className="bg-success text-white text-center p-3">


                <p className="mb-0">

                    © 2026 Local Farmer Marketplace

                </p>


            </footer>



        </div>

    );

}


export default Home;