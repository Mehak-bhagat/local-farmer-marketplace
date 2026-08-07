import React, { useEffect, useState, useContext } from "react";
import API from "../api/AxiosConfig";
import { AuthContext } from "../context/AuthContext";


function MyOrders() {


    const { user } = useContext(AuthContext);

    const [orders, setOrders] = useState([]);


    useEffect(() => {

        if (user && user.id) {

            fetchOrders();

        }

    }, [user]);



    const fetchOrders = async () => {

        try {

            const response = await API.get(
                `/orders/customer/${user.id}`
            );


            console.log(
                "MY ORDERS RESPONSE:",
                response.data
            );


            if (Array.isArray(response.data)) {

                setOrders(response.data);

            } else {

                setOrders([]);

            }


        } catch (error) {

            console.log(
                "MY ORDERS ERROR:",
                error
            );

            setOrders([]);

        }

    };



    return (

        <div className="container mt-5">


            <h2 className="text-center mb-4">
                My Orders
            </h2>



            {

                orders.length === 0 ?


                (

                    <div className="text-center">

                        <h4>
                            No Orders Found
                        </h4>

                    </div>

                )


                :


                orders.map((order) => (


                    <div
                    key={order.id}
                    className="card shadow p-4 mb-4"
                    >



                        <h5>
                            Order ID : {order.id}
                        </h5>



                        <p>
                            <b>
                                Total Amount :
                            </b>

                            ₹{order.totalAmount}
                        </p>



                        <p>
                            <b>
                                Status :
                            </b>

                            {" "}

                            {order.orderStatus}

                        </p>




                        <hr />



                        <h6>
                            Products
                        </h6>



                        {

                            order.orderItems &&

                            order.orderItems.map((item)=>(


                                <div key={item.id}>


                                    <p>

                                        {item.product?.name}

                                        {" × "}

                                        {item.quantity}


                                    </p>


                                </div>


                            ))

                        }



                    </div>


                ))

            }



        </div>

    );

}


export default MyOrders;