import React, {useEffect} from "react";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useLazyGetCurrentUserQuery } from "./features/auth/api/authApi";
import { useDispatch } from "react-redux";
import { authActions } from "./features/auth/store/authSlice";

const App = () => {
    const dispatch = useDispatch();
    const [getCurrentUser] = useLazyGetCurrentUserQuery();

    useEffect(() => {
        const access_token = localStorage.getItem("FINANCIA_access_token");
        console.log({access_token})
        if (access_token) {
            getCurrentUser()
                .unwrap()
                .then((user) => {console.log({user}); dispatch(authActions.setUser(user))})
                .catch((err) => console.log(err) );
        }
    }, [getCurrentUser, dispatch]);


    return (
        <>
            <ToastContainer />
            <AppRoutes />
        </>
    );
};
export default App;
