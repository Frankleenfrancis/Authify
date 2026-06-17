import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useContext, useEffect, useRef, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Menubar = () => {

    const navigate = useNavigate();
    const { userData, backendURL, setUserData, setIsLoggedIn } = useContext(AppContext);

    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = async () => {
        try {
            const response = await axios.post(backendURL + "/logout", {}, { withCredentials: true });

            if (response.status === 200) {
                setIsLoggedIn(false);
                setUserData(null);
                setDropdownOpen(false);
                navigate("/");
            }

        } catch (error) {
            toast.error(error?.response?.data?.message || "Something went wrong");
        }
    };

    const sendVerificationOtp = async () => {
        try {
            const response = await axios.post(
                backendURL + "/send-otp",
                {},
                { withCredentials: true }
            );

            if (response.status === 200) {
                setDropdownOpen(false);
                navigate("/email-verify");
                toast.success("OTP has been sent successfully.");
            }

        } catch (error) {
            toast.error(error?.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <nav className="navbar bg- px-5 py-4 d-flex justify-content-between align-items-center">

            <div className="d-flex align-items-center gap-2">
                <img src={assets.authz} alt="logo" width="30" height="24" />
                <span className="fw-bold fs-4 text-dark">HCM Authify</span>
            </div>

            {userData ? (

                <div className="position-relative" ref={dropdownRef}>

                    <div
                        className="bg-dark text-white rounded-circle d-flex justify-content-center align-items-center"
                        style={{
                            width: "40px",
                            height: "40px",
                            cursor: "pointer",
                            userSelect: "none"
                        }}
                        onClick={() => setDropdownOpen(prev => !prev)}
                    >
                        {userData?.name?.[0]?.toUpperCase()}
                    </div>

                    {dropdownOpen && (
                        <div
                            className="position-absolute shadow bg-white rounded p-2"
                            style={{
                                top: "50px",
                                right: 0,
                                zIndex: 100
                            }}
                        >

                            {!userData?.isAccountVerified && (
                                <div
                                    className="dropdown-item py-1 px-2"
                                    style={{ cursor: "pointer" }}
                                    onClick={sendVerificationOtp}
                                >
                                    Verify Email
                                </div>
                            )}

                            <div
                                className="dropdown-item py-1 px-2 text-danger"
                                style={{ cursor: "pointer" }}
                                onClick={handleLogout}
                            >
                                Logout
                            </div>

                        </div>
                    )}

                </div>

            ) : (

                <div
                    className="btn btn-outline-dark rounded-pill px-3"
                    onClick={() => navigate("/login")}
                >
                    Login
                    <i className="bi bi-arrow-right ms-2"></i>
                </div>

            )}

        </nav>
    );
};

export default Menubar;