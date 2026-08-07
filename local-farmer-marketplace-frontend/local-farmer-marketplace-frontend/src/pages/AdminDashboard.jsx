import React, { useEffect, useState } from "react";
import API from "../api/AxiosConfig";

function AdminDashboard() {

    const [orders, setOrders] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [farmers, setFarmers] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {

        try {

            const ordersResponse = await API.get("/orders");
            const customersResponse = await API.get("/customers");
            const farmersResponse = await API.get("/farmers");

            console.log("Orders:", ordersResponse.data);
            console.log("Customers:", customersResponse.data);
            console.log("Farmers:", farmersResponse.data);

            // Orders
            setOrders(
                Array.isArray(ordersResponse.data)
                    ? ordersResponse.data
                    : ordersResponse.data.content || []
            );

            // Customers
            setCustomers(
                Array.isArray(customersResponse.data)
                    ? customersResponse.data
                    : customersResponse.data.content || []
            );

            // Farmers
            setFarmers(
                Array.isArray(farmersResponse.data)
                    ? farmersResponse.data
                    : farmersResponse.data.content || []
            );

        } catch (error) {

            console.log("ADMIN ERROR:", error);

        }

    };

    const revenue = orders.reduce(
        (sum, order) => sum + (order.totalAmount || 0),
        0
    );

    return (

        <div className="container mt-5">

            <h2 className="text-center mb-4">
                Admin Dashboard
            </h2>

            <div className="row">

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center p-3">
                        <h5>Total Orders</h5>
                        <h2>{orders.length}</h2>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center p-3">
                        <h5>Total Revenue</h5>
                        <h2>₹{revenue}</h2>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center p-3">
                        <h5>Total Customers</h5>
                        <h2>{customers.length}</h2>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card shadow text-center p-3">
                        <h5>Total Farmers</h5>
                        <h2>{farmers.length}</h2>
                    </div>
                </div>

            </div>

            <hr />

            <h3 className="mb-3">
                All Orders
            </h3>

            {orders.length === 0 ? (

                <div className="alert alert-info">
                    No Orders Found
                </div>

            ) : (

                orders.map((order) => (

                    <div
                        className="card shadow-sm mb-3"
                        key={order.id}
                    >

                        <div className="card-body">

                            <h5>
                                Order #{order.id}
                            </h5>

                            <p>
                                <strong>Status:</strong> {order.orderStatus}
                            </p>

                            <p>
                                <strong>Amount:</strong> ₹{order.totalAmount}
                            </p>

                            <p>
                                <strong>Customer:</strong>{" "}
                                {order.customer
                                    ? order.customer.name
                                    : "Unknown"}
                            </p>

                        </div>

                    </div>

                ))

            )}

        </div>

    );

}

export default AdminDashboard;