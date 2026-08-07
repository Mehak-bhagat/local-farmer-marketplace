import React, {
    useEffect,
    useState,
    useContext
} from "react";

import API from "../api/AxiosConfig";
import { AuthContext } from "../context/AuthContext";


function Profile(){


    const { user } = useContext(AuthContext);


    const [profile,setProfile] = useState(null);





    useEffect(()=>{


        if(user && user.id){

            loadProfile();

        }


    },[user]);







    const loadProfile = async()=>{


        try{


            let response;


            if(user.role === "FARMER"){


                response = await API.get(

                    `/farmers/${user.id}`

                );


            }
            else{


                response = await API.get(

                    `/customers/${user.id}`

                );


            }



            setProfile(response.data);



        }
        catch(error){


            console.log(error);


            alert("Unable to load profile");


        }


    };








    if(!user){


        return (

            <h4 className="text-center mt-5">

                Please Login First

            </h4>

        );


    }






    if(!profile){


        return (

            <h4 className="text-center mt-5">

                Loading Profile...

            </h4>

        );


    }







    return (


        <div className="container mt-5">


            <div className="card shadow p-4">


                <h2 className="text-center mb-4">

                    My Profile

                </h2>





                <h4 className="text-center text-success">

                    {user.role === "FARMER"

                    ?

                    "Farmer Profile"

                    :

                    "Customer Profile"

                    }

                </h4>







                <hr />





                <p>

                    <b>Name:</b> {profile.name}

                </p>





                <p>

                    <b>Email:</b> {profile.email}

                </p>






                <p>

                    <b>Phone:</b> {profile.phone}

                </p>






                {

                user.role === "FARMER"

                ?

                (

                    <>

                    <p>

                        <b>City:</b> {profile.city}

                    </p>


                    <p>

                        <b>Account Type:</b> Farmer

                    </p>


                    </>

                )


                :

                (

                    <>

                    <p>

                        <b>Address:</b> {profile.address}

                    </p>


                    <p>

                        <b>Account Type:</b> Customer

                    </p>


                    </>

                )

                }





            </div>


        </div>


    );


}


export default Profile;