import { createContext, useEffect, useState } from "react";
import { AppConstants } from "../util/constants";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

export const AppContextProvider = (props) => {

    axios.defaults.withCredentials = true;

    const backendURL = AppConstants.BACKEND_URL;

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);


    const getUserData = async () => {

        try {

            const response = await axios.get(`${backendURL}/profile`);

            if (response.status === 200) {
                setUserData(response.data);
            }

        } catch (error) {

            toast.error(
                error?.response?.data?.message || "Unable to retrieve profile"
            );

        }

    };


    const getAuthStatus = async () => {

        try {

            const response = await axios.get(`${backendURL}/isAuthenticated`);

            if (response.status === 200 && response.data === true) {

                setIsLoggedIn(true);
                await getUserData();

            } else {

                setIsLoggedIn(false);
                setUserData(null);

            }

        } catch (error) {

            // 401 = not logged in (normal case)
            if (error.response && error.response.status === 401) {

                setIsLoggedIn(false);
                setUserData(null);

            } else {

                toast.error(
                    error?.response?.data?.message || "Authentication check failed"
                );

            }

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {
        getAuthStatus();
    }, []);


    const contextValue = {

        backendURL,
        isLoggedIn, setIsLoggedIn,
        userData, setUserData,
        getUserData,
        loading

    };


    return (

        <AppContext.Provider value={contextValue}>
            {props.children}
        </AppContext.Provider>

    );

};