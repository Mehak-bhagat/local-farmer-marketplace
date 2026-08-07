import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/AxiosConfig";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        city: "",
        role: "CUSTOMER"
    });

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post("/auth/register", user);

            alert("Registration Successful");

            navigate("/login");

        } catch (error) {

            console.log(error);

            alert("Registration Failed");

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-4 mx-auto" style={{ maxWidth: "500px" }}>

                <h2 className="text-center mb-4">

                    Register

                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        className="form-control mb-3"
                        placeholder="Full Name"
                        value={user.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        className="form-control mb-3"
                        placeholder="Email"
                        value={user.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="phone"
                        className="form-control mb-3"
                        placeholder="Phone"
                        value={user.phone}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="city"
                        className="form-control mb-3"
                        placeholder="City"
                        value={user.city}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="password"
                        className="form-control mb-3"
                        placeholder="Password"
                        value={user.password}
                        onChange={handleChange}
                        required
                    />

                    <div className="mb-3">

                        <label className="form-label">

                            Register As

                        </label>

                        <select
                            name="role"
                            className="form-control"
                            value={user.role}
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

                        Register

                    </button>

                </form>

            </div>

        </div>

    );

}

export default Register;