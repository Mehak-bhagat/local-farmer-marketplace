import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

import API from "../api/AxiosConfig";


function Checkout(){


    const {

        cartItems,
        totalPrice

    } = useCart();



    const { user } = useContext(AuthContext);



    const navigate = useNavigate();



    const [loading,setLoading] = useState(false);




    const placeOrder = async()=>{


        if(!user){

            alert("Please Login First");

            return;

        }




        if(cartItems.length===0){


            alert("Cart is Empty");

            return;

        }




        try{


            setLoading(true);




            const orderData = {


                customer:{


                    id:user.id


                },



                orderItems:

                cartItems.map(item=>(


                    {


                        product:{


                            id:item.id


                        },


                        quantity:item.quantity



                    }


                ))



            };




            console.log(
                "Sending Order:",
                orderData
            );





            const response = await API.post(

                "/orders",

                orderData

            );





            console.log(

                "Order Created:",

                response.data

            );





            localStorage.setItem(

                "orderId",

                response.data.id

            );




            localStorage.setItem(

                "totalAmount",

                response.data.totalAmount

            );





            alert(

                "Order Created Successfully"

            );




            navigate("/payment");




        }

        catch(error){



            console.log(error);



            alert(

                "Order Creation Failed"

            );


        }

        finally{


            setLoading(false);


        }


    };







    return(


        <div className="container mt-5">



            <div className="card shadow p-4">



                <h2 className="text-center">

                    Checkout

                </h2>




                <hr/>




                {

                    cartItems.map(item=>(


                        <div key={item.id}>


                            <h5>

                                {item.name}

                            </h5>



                            <p>

                                Quantity:
                                {item.quantity}

                            </p>



                            <p>

                                Price:
                                ₹{item.price * item.quantity}

                            </p>



                        </div>


                    ))

                }





                <h3 className="text-end">


                    Total:
                    ₹{totalPrice}


                </h3>






                <button


                className="btn btn-success mt-3"


                onClick={placeOrder}


                disabled={loading}



                >



                    {

                        loading

                        ?

                        "Creating Order..."

                        :

                        "Proceed To Payment"


                    }



                </button>



            </div>



        </div>



    );

}



export default Checkout;