import React from "react";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";


// Components
import Navbar from "./components/Navbar";


// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Payment from "./pages/Payment";
import Products from "./pages/Products";

import AddProduct from "./pages/AddProduct";
import MyProducts from "./pages/MyProducts";

import FarmerDashboard from "./pages/FarmerDashboard";
import FarmerOrders from "./pages/FarmerOrders";


import Checkout from "./pages/Checkout";
import MyOrders from "./pages/MyOrders";


import AdminDashboard from "./pages/AdminDashboard";

import Cart from "./pages/Cart";

import Profile from "./pages/Profile";





function App(){


    return (


        <BrowserRouter>


            <Navbar />


            <Routes>



                {/* Home */}

                <Route

                    path="/"

                    element={<Home />}

                />





                {/* Authentication */}

                <Route

                    path="/login"

                    element={<Login />}

                />


                <Route

                    path="/register"

                    element={<Register />}

                />






                {/* Products */}

                <Route

                    path="/products"

                    element={<Products />}

                />







                {/* Cart */}

                <Route

                    path="/cart"

                    element={<Cart />}

                />








                {/* Profile */}

                <Route

                    path="/profile"

                    element={<Profile />}

                />








                {/* Farmer */}

                <Route

                    path="/farmer-dashboard"

                    element={<FarmerDashboard />}

                />



                <Route

                    path="/add-product"

                    element={<AddProduct />}

                />



                <Route

                    path="/my-products"

                    element={<MyProducts />}

                />



                <Route

                    path="/farmer-orders"

                    element={<FarmerOrders />}

                />







                {/* Customer */}

                <Route

                    path="/checkout"

                    element={<Checkout />}

                />



                <Route

                    path="/my-orders"

                    element={<MyOrders />}

                />


               <Route

    path="/payment"

    element={<Payment />}

/>





                {/* Admin */}

                <Route

                    path="/admin-dashboard"

                    element={<AdminDashboard />}

                />




            </Routes>



        </BrowserRouter>


    );

}



export default App;