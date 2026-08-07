import React, { useEffect, useState } from "react";
import axios from "axios";

function Orders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {

            const response = await axios.get(
                "http://localhost:8080/orders"
            );

            setOrders(response.data);

        } catch (error) {
            console.log(error);
            alert("Failed to load orders");
        }
    };

    return (
        <div style={{ padding: "20px" }}>

            <h2>My Orders</h2>

            {orders.length === 0 ? (

                <p>No Orders Found</p>

            ) : (

                orders.map(order => (

                    <div
                        key={order.id}
                        style={{
                            border: "1px solid gray",
                            marginBottom: "20px",
                            padding: "15px",
                            borderRadius: "10px"
                        }}
                    >

                        <h3>Order #{order.id}</h3>

                        <p>
                            <b>Status :</b> {order.orderStatus}
                        </p>

                        <p>
                            <b>Total :</b> ₹{order.totalAmount}
                        </p>

                        <h4>Products</h4>

                        {
                            order.orderItems.map(item => (

                                <div
                                    key={item.id}
                                    style={{ marginLeft: "20px" }}
                                >

                                    <p>
                                        {item.product.name}
                                    </p>

                                    <p>
                                        Qty : {item.quantity}
                                    </p>

                                    <p>
                                        Price : ₹{item.price}
                                    </p>

                                    <hr />

                                </div>

                            ))
                        }

                    </div>

                ))

            )}

        </div>
    );
}

export default Orders;