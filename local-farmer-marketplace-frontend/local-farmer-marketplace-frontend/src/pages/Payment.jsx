import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/AxiosConfig";
import { useCart } from "../context/CartContext";

function Payment() {

    const navigate = useNavigate();

    const { clearCart } = useCart();

    const orderId = localStorage.getItem("orderId");

    const totalAmount = localStorage.getItem("totalAmount");

    const [paymentMethod, setPaymentMethod] = useState("COD");

    const [loading, setLoading] = useState(false);

    const makePayment = async () => {

        if (!orderId) {

            alert("Order not found");

            return;

        }

        try {

            setLoading(true);

            const paymentData = {

                paymentMethod: paymentMethod,

                order: {

                    id: Number(orderId)

                }

            };

            const response = await API.post(
                "/payments",
                paymentData
            );

            console.log(response.data);

            alert("Payment Successful");

            clearCart();

            localStorage.removeItem("orderId");
            localStorage.removeItem("totalAmount");

            navigate("/my-orders");

        }

        catch (error) {

            console.log(error);

            alert("Payment Failed");

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-4">

                <h2 className="text-center mb-4">

                    Payment

                </h2>

                <h4 className="text-center">

                    Total Amount

                </h4>

                <h2 className="text-center text-success">

                    ₹{totalAmount}

                </h2>

                <hr />

                <h5>Select Payment Method</h5>

                <div className="form-check mt-3">

                    <input
                        type="radio"
                        className="form-check-input"
                        value="COD"
                        checked={paymentMethod === "COD"}
                        onChange={(e) =>
                            setPaymentMethod(e.target.value)
                        }
                    />

                    <label className="form-check-label">

                        Cash On Delivery

                    </label>

                </div>

                <div className="form-check mt-3">

                    <input
                        type="radio"
                        className="form-check-input"
                        value="UPI"
                        checked={paymentMethod === "UPI"}
                        onChange={(e) =>
                            setPaymentMethod(e.target.value)
                        }
                    />

                    <label className="form-check-label">

                        UPI

                    </label>

                </div>

                <div className="form-check mt-3">

                    <input
                        type="radio"
                        className="form-check-input"
                        value="CARD"
                        checked={paymentMethod === "CARD"}
                        onChange={(e) =>
                            setPaymentMethod(e.target.value)
                        }
                    />

                    <label className="form-check-label">

                        Debit / Credit Card

                    </label>

                </div>

                <button

                    className="btn btn-success w-100 mt-4"

                    onClick={makePayment}

                    disabled={loading}

                >

                    {

                        loading

                            ? "Processing..."

                            : "Pay Now"

                    }

                </button>

            </div>

        </div>

    );

}

export default Payment;