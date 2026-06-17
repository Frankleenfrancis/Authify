import React from "react";
import { useContext } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Welcomebar = () => {

    const navigate = useNavigate();
    const { userData } = useContext(AppContext);

    return (
        <div className="text-center d-flex flex-column align-items-center justify-content-center py-5 px-3" style={{ minHeight: "80vh" }}>
            <img src={assets.Home2} alt="header" width={120} className="mb-4" />

            <h5 className="fw-semibold">
                Hey {userData ? userData.name : 'Developer'} <span role="img" aria-label="wave">🤞</span>
            </h5>
            <h1 className="fw-bold display-5 mb-3">Welcome page</h1>

            <p className="text-muted fs-5 mb-4" style={{ maxWidth: "500px" }}>
                here is the welcome page
            </p>

            <button className="btn btn-outline-dark rounded-pill px-4 py-2" onClick={() => navigate("/Dashboard")}>
                GetStarted
            </button>
        </div>
    )
}
export default Welcomebar;




