import { ROUTES } from "@/routes/routePaths";
import { useEffect } from "react";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";

import Header from "./components/Header";
import Profile from "./components/Profile";
import Stats from "./components/Stats";

import { useGetUserQuery } from "../../api/adminUsersApi";

const UserDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: user, isLoading, isError, error } = useGetUserQuery(id);

    useEffect(() => {
        if (!isLoading && !user || isError) {
            toast.error(error.message || "Failed to fetch user");
            navigate(ROUTES.RESTRICTIONS.notFound);
        }
    });

    return (
        user && (
            <div className="p-6 space-y-6">
                <Header user={user} />
                <Profile user={user.profile} />
                <Stats data={user.stats} />
            </div>
        )
    );
};

export default UserDetailPage;
