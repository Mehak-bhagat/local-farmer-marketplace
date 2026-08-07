import React from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";


function Cart() {


    const {

        cartItems = [],

        removeFromCart,

        updateQuantity,

        totalPrice = 0

    } = useCart();





    return (

        <div className="container mt-5">


            <h2 className="text-center mb-4">
                Shopping Cart
            </h2>





            {
                cartItems.length === 0

                ?

                (

                    <div className="text-center">

                        <h4>
                            Your Cart is Empty
                        </h4>


                        <Link

                            to="/products"

                            className="btn btn-success mt-3"

                        >

                            Continue Shopping

                        </Link>


                    </div>

                )


                :


                (

                    <>


                        <table className="table table-bordered table-striped">


                            <thead className="table-success">


                                <tr>

                                    <th>
                                        Image
                                    </th>

                                    <th>
                                        Product Name
                                    </th>

                                    <th>
                                        Price
                                    </th>

                                    <th>
                                        Quantity
                                    </th>

                                    <th>
                                        Total
                                    </th>

                                    <th>
                                        Action
                                    </th>


                                </tr>


                            </thead>





                            <tbody>


                                {

                                    cartItems.map((item) => (


                                        <tr key={item.id}>


                                            <td>

                                                <img

                                                    src={
                                                        item.imageUrl ||
                                                        "https://via.placeholder.com/70"
                                                    }

                                                    alt={item.name}

                                                    width="70"

                                                    height="70"

                                                />

                                            </td>





                                            <td>

                                                {item.name}

                                            </td>





                                            <td>

                                                ₹{item.price}

                                            </td>






                                            <td>


                                                <button

                                                    className="btn btn-danger btn-sm"

                                                    onClick={() =>

                                                        updateQuantity(

                                                            item.id,

                                                            item.quantity - 1

                                                        )

                                                    }

                                                >

                                                    -

                                                </button>





                                                <span className="mx-3">

                                                    {item.quantity}

                                                </span>





                                                <button

                                                    className="btn btn-success btn-sm"

                                                    onClick={() =>

                                                        updateQuantity(

                                                            item.id,

                                                            item.quantity + 1

                                                        )

                                                    }

                                                >

                                                    +

                                                </button>


                                            </td>







                                            <td>

                                                ₹
                                                {
                                                    item.price *
                                                    item.quantity
                                                }

                                            </td>







                                            <td>


                                                <button

                                                    className="btn btn-danger"

                                                    onClick={() =>

                                                        removeFromCart(

                                                            item.id

                                                        )

                                                    }

                                                >

                                                    Remove

                                                </button>


                                            </td>





                                        </tr>


                                    ))

                                }



                            </tbody>


                        </table>








                        <div className="text-end">


                            <h3>

                                Total Amount:

                                {" "}

                                ₹{totalPrice}


                            </h3>





                            <Link

                                to="/checkout"

                                className="btn btn-success mt-3"

                            >

                                Proceed To Checkout

                            </Link>


                        </div>




                    </>


                )


            }





        </div>

    );

}



export default Cart;