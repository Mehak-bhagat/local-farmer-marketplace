import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/AxiosConfig";

function UploadProductImage() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [file, setFile] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const uploadImage = async (e) => {

        e.preventDefault();

        if (!file) {
            alert("Please select an image.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {

            const token = localStorage.getItem("token");

            await API.post(
                `/products/${id}/image`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Image uploaded successfully!");

            navigate("/my-products");

        } catch (error) {

            console.error(error);

            alert("Image upload failed.");

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow p-4">

                <h2 className="text-center mb-4">
                    Upload Product Image
                </h2>

                <form onSubmit={uploadImage}>

                    <div className="mb-3">

                        <input
                            type="file"
                            className="form-control"
                            accept="image/*"
                            onChange={handleFileChange}
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn btn-success w-100"
                    >
                        Upload Image
                    </button>

                </form>

            </div>

        </div>

    );

}

export default UploadProductImage;