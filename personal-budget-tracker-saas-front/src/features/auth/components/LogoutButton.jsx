import React from "react";
import { useLogoutMutation } from "@/features/auth/api/authApi";
import { useDispatch } from "react-redux";
import { authActions } from "@/features/auth/store/authSlice";
import { useNavigate } from "react-router-dom";
import Button from "@/core/components/ui/button";

const LogoutButton = (props) => {
    const [logout] = useLogoutMutation();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout().unwrap(); // POST request to /api/logout
            dispatch(authActions.logoutUser()); // clear Redux state
            navigate("/login"); // redirect to login page
        } catch (err) {
            console.error("Logout failed:", err);
        }
    };

    return (
        <Button variant="outline" onClick={handleLogout} {...props}>
            Log out
        </Button>
    );
};

export default LogoutButton;
