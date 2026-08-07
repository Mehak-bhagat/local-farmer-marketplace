import React, {useEffect, useState, useContext} from "react";

import API from "../api/AxiosConfig";

import {AuthContext} from "../context/AuthContext";



function FarmerOrders(){


    const {user}=useContext(AuthContext);



    const [orders,setOrders]=useState([]);

    const [loading,setLoading]=useState(true);





    useEffect(()=>{


        if(user && user.id){

            loadOrders();

        }


    },[user]);







    const loadOrders=async()=>{


        try{


            const response = await API.get(

                `/orders/farmer/${user.id}`

            );



            console.log(

                "Farmer Orders:",

                response.data

            );




            if(Array.isArray(response.data)){


                setOrders(response.data);


            }

            else{


                setOrders([]);


            }



        }

        catch(error){


            console.log(error);


            setOrders([]);


        }

        finally{


            setLoading(false);


        }


    };







    const changeStatus=async(id,status)=>{


        try{


            let url="";



            if(status==="ACCEPTED"){


                url=`/orders/${id}/accept`;


            }



            if(status==="REJECTED"){


                url=`/orders/${id}/reject`;


            }



            if(status==="DELIVERED"){


                url=`/orders/${id}/deliver`;


            }




            await API.put(url);




            alert(

                "Order Updated"

            );




            loadOrders();



        }

        catch(error){


            console.log(error);


            alert(

                "Update Failed"

            );


        }


    };







    if(loading){


        return(

            <div className="container mt-5">


                <h3>

                    Loading Orders...

                </h3>


            </div>

        );


    }







    return(


        <div className="container mt-5">



            <h2 className="text-center mb-4">

                Farmer Orders

            </h2>





            {

                orders.length===0 ?



                (

                    <h4 className="text-center">

                        No Orders Found

                    </h4>


                )



                :



                orders.map(order=>(



                    <div

                    className="card shadow p-4 mb-3"

                    key={order.id}

                    >




                        <h5>

                            Order ID :
                            {order.id}

                        </h5>





                        <p>

                            Amount :

                            ₹{order.totalAmount}

                        </p>





                        <p>


                            Status :

                            <b>

                            {order.orderStatus}

                            </b>


                        </p>






                        <h6>

                            Products

                        </h6>






                        {

                            order.orderItems &&

                            order.orderItems.map(item=>(



                                <p key={item.id}>


                                    {

                                    item.product

                                    ?

                                    item.product.name

                                    :

                                    "Product"

                                    }



                                    {" × "}



                                    {item.quantity}


                                </p>



                            ))


                        }







                        {

                            order.orderStatus==="PENDING"

                            &&



                            <div>



                            <button

                            className="btn btn-success me-2"


                            onClick={()=>changeStatus(

                                order.id,

                                "ACCEPTED"

                            )}


                            >

                                Accept


                            </button>





                            <button

                            className="btn btn-danger"


                            onClick={()=>changeStatus(

                                order.id,

                                "REJECTED"

                            )}


                            >

                                Reject


                            </button>




                            </div>



                        }







                        {

                            order.orderStatus==="ACCEPTED"

                            &&



                            <button

                            className="btn btn-primary"


                            onClick={()=>changeStatus(

                                order.id,

                                "DELIVERED"

                            )}



                            >

                                Mark Delivered


                            </button>



                        }







                    </div>



                ))


            }





        </div>


    );

}


export default FarmerOrders;