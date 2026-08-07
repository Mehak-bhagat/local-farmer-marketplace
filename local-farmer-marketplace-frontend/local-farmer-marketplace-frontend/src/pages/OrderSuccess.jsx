import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function OrderSuccess() {

    const location = useLocation();
    const navigate = useNavigate();

    const payment = location.state?.payment;

    if (!payment) {
        return (
            <div className="container mt-5 text-center">
                <h2>No Payment Information Found</h2>

                <button
                    className="btn btn-primary mt-3"
                    onClick={() => navigate("/")}
                >
                    Back to Home
                </button>
            </div>
        );
    }

    return (

        <div className="container mt-5">

            <div className="card shadow-lg p-4">

                <h1 className="text-success text-center">
                    Payment Successful 🎉
                </h1>

                <hr />

                <h4>Payment Details</h4>

                <p>
                    <strong>Payment ID :</strong> {payment.id}
                </p>

                <p>
                    <strong>Order ID :</strong> {payment.order.id}
                </p>

                <p>
                    <strong>Amount :</strong> ₹{payment.amount}
                </p>

                <p>
                    <strong>Payment Method :</strong> {payment.paymentMethod}
                </p>

                <p>
                    <strong>Status :</strong> {payment.paymentStatus}
                </p>

                <button
                    className="btn btn-success mt-4"
                    onClick={() => navigate("/orders")}
                >
                    View My Orders
                </button>

                <button
                    className="btn btn-outline-primary mt-3"
                    onClick={() => navigate("/")}
                >
                    Continue Shopping
                </button>

            </div>

        </div>

    );
}

export default OrderSuccess;