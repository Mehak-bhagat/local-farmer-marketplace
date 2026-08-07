import React, { useEffect, useState } from "react";
import API from "../api/AxiosConfig";

function OrderHistory() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {

        try {

            const response = await API.get("/orders");

            setOrders(response.data);

        } catch (error) {

            console.log(error);

            alert("Unable to load orders.");

        }

    };

    return (

        <div className="container mt-5">

            <h2 className="text-center mb-4">
                Order History
            </h2>

            {

                orders.length === 0 ?

                (

                    <h4 className="text-center">
                        No Orders Found
                    </h4>

                )

                :

                (

                    <table className="table table-bordered table-striped">

                        <thead className="table-success">

                            <tr>

                                <th>Order ID</th>
                                <th>Total Amount</th>
                                <th>Status</th>
                                <th>Total Items</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                orders.map((order) => (

                                    <tr key={order.id}>

                                        <td>{order.id}</td>

                                        <td>₹{order.totalAmount}</td>

                                        <td>{order.orderStatus}</td>

                                        <td>
                                            {order.orderItems
                                                ? order.orderItems.length
                                                : 0}
                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                )

            }

        </div>

    );

}

export default OrderHistory;