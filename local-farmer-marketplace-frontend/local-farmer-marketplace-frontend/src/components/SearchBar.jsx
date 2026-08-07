import React, { useState } from "react";


function SearchBar({ onSearch }) {


    const [keyword, setKeyword] = useState("");



    const handleSearch = (e) => {


        e.preventDefault();


        onSearch(keyword);


    };




    return (

        <form 
            onSubmit={handleSearch}
            className="d-flex mb-4"
        >


            <input

                type="text"

                className="form-control"

                placeholder="Search products..."

                value={keyword}

                onChange={(e)=>setKeyword(e.target.value)}

            />



            <button

                className="btn btn-success ms-2"

                type="submit"

            >

                Search

            </button>


        </form>

    );

}


export default SearchBar;