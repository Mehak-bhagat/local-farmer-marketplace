import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";
import { AuthContext } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();

    const { login } = useContext(AuthContext);

    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
        role: "CUSTOMER"
    });

    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:8080/auth/login",
                loginData
            );

            const token = response.data.token;
            const user = response.data.user;

            login(token, user);

            alert("Login Successful");

            if (user.role === "FARMER") {
                navigate("/farmer-dashboard");
            } else {
                navigate("/products");
            }

        } catch (error) {

            console.log(error);

            if (error.response) {
                alert(error.response.data);
            } else {
                alert("Login Failed");
            }

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>

                <h2 className="text-center mb-4">
                    Login
                </h2>

                <form onSubmit={handleLogin}>

                    <div className="mb-3">
                        <label>Email</label>

                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            value={loginData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Password</label>

                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            value={loginData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-3">

                        <label>Login As</label>

                        <select
                            name="role"
                            className="form-control"
                            value={loginData.role}
                            onChange={handleChange}
                        >
                            <option value="CUSTOMER">
                                Customer
                            </option>

                            <option value="FARMER">
                                Farmer
                            </option>
                        </select>

                    </div>

                    <button
                        type="submit"
                        className="btn btn-success w-100"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>

    );

}

export default Login;