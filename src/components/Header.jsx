
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Header = () => {

    const navigate = useNavigate();

    return (

        <div className="text-center d-flex flex-column align-items-center justify-content-center py-5 px-3" style={{ minHeight: "80vh" }}>
            <div class="col-md-8 text-left mb-0 align-self-center adjust-for-crumb">
                <img src={assets.claims} alt="header" width={120} className="mb-4" />
                <h1>
                    <p>Healthcare Claims Management  </p>
                </h1>
                <p className="text-muted fs-5 align-items-center justify-content-center mb-4 ">
                    Let's start with a quick product tour and you can setup the authentication in no time!
                </p>
                <button className="btn btn-outline-dark rounded-pill px-4 py-2" onClick={() => navigate("/login")}>
                    GetStarted
                </button>
            </div>

        </div>

    )
}
export default Header;