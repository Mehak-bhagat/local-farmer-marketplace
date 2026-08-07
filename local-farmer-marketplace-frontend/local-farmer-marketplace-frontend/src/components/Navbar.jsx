import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

function Navbar() {

    const { token, user, logout } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (

        <nav className="navbar navbar-expand-lg navbar-dark bg-success">

            <div className="container">

                <Link
                    className="navbar-brand"
                    to="/"
                >
                    Local Farmer Marketplace
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarNav"
                >

                    <ul className="navbar-nav ms-auto">

                        {/* Home */}
                        <li className="nav-item">
                            <Link
                                className="nav-link"
                                to="/"
                            >
                                Home
                            </Link>
                        </li>

                        {/* Products */}
                        <li className="nav-item">
                            <Link
                                className="nav-link"
                                to="/products"
                            >
                                Products
                            </Link>
                        </li>

                        {token ? (

                            <>

                                {/* Profile */}
                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/profile"
                                    >
                                        Profile
                                    </Link>
                                </li>

                                {/* Customer Menu */}
                                {user?.role === "CUSTOMER" && (
                                    <>
                                        <li className="nav-item">
                                            <Link
                                                className="nav-link"
                                                to="/cart"
                                            >
                                                Cart
                                            </Link>
                                        </li>

                                        <li className="nav-item">
                                            <Link
                                                className="nav-link"
                                                to="/my-orders"
                                            >
                                                My Orders
                                            </Link>
                                        </li>
                                    </>
                                )}

                                {/* Farmer Menu */}
                                {user?.role === "FARMER" && (
                                    <>
                                        <li className="nav-item">
                                            <Link
                                                className="nav-link"
                                                to="/farmer-dashboard"
                                            >
                                                Farmer Dashboard
                                            </Link>
                                        </li>

                                        <li className="nav-item">
                                            <Link
                                                className="nav-link"
                                                to="/add-product"
                                            >
                                                Add Product
                                            </Link>
                                        </li>

                                        <li className="nav-item">
                                            <Link
                                                className="nav-link"
                                                to="/my-products"
                                            >
                                                My Products
                                            </Link>
                                        </li>

                                        <li className="nav-item">
                                            <Link
                                                className="nav-link"
                                                to="/farmer-orders"
                                            >
                                                Farmer Orders
                                            </Link>
                                        </li>
                                    </>
                                )}

                                {/* Admin Dashboard - Visible to all logged-in users */}
                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/admin-dashboard"
                                    >
                                        Admin Dashboard
                                    </Link>
                                </li>

                                {/* Logout */}
                                <li className="nav-item">
                                    <button
                                        className="btn btn-light ms-2"
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </button>
                                </li>

                            </>

                        ) : (

                            <>

                                {/* Login */}
                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/login"
                                    >
                                        Login
                                    </Link>
                                </li>

                                {/* Register */}
                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/register"
                                    >
                                        Register
                                    </Link>
                                </li>

                            </>

                        )}

                    </ul>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;