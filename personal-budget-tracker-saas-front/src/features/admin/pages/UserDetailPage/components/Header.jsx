import { Link, useNavigate } from "react-router-dom";
import { Trash2, ArrowLeft, TriangleAlert, UserX } from "lucide-react";
import { ROUTES } from "@/routes/routePaths";
import { toast } from "react-toastify";

import { useDeleteUserMutation } from "@/features/admin/api/adminUsersApi";
import { useUpdateUserRoleMutation } from "@/features/admin/api/adminUsersApi";

const Header = ({ user }) => {
    const navigate = useNavigate();
    const [deleteUser, { isDeleteLoading }] = useDeleteUserMutation();
    const [updateUser, { isUpdateLoading }] = useUpdateUserRoleMutation();

    const handleUserDelete = async () => {
        try {
            await deleteUser(user.id).unwrap();
            toast.success("User deleted successfully");
            navigate(ROUTES.ADMIN.users);
        } catch (err) {
            toast.error(err.message);
        }
    };
    const handleUserDeactivate = async () => {
        try{
            await updateUser(user.id).unwrap();
            toast.success("User deactivated successfully");
        }
        catch(err){
            toast.error(err.message || "Failed to deactivate")
        }
    };
    const handleUserSuspend = async () => {
        try{
            await updateUser(user.id).unwrap();
            toast.success("User suspended successfully");
        }
        catch(err){
            toast.error(err.message || "Failed to suspend")
        }
    };

    return (
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
                <Link
                    to={ROUTES.ADMIN.users}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    <ArrowLeft className="h-5 w-5" />
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        <span>User Details</span>
                    </h1>
                    <p className="text-gray-600 mt-1">
                        <span>Manage user account and permissions</span>
                    </p>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-3">
                <button
                    className="flex items-center gap-2 text-center px-4 py-2 bg-yellow-100 text-yellow-700 rounded-xl hover:bg-yellow-200 transition-colors cursor-pointer"
                    onClick={handleUserSuspend}
                >
                    <TriangleAlert className="h-4 w-4" />
                    <span className="font-medium max-xs:hidden">Suspend</span>
                </button>
                <button
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
                    onClick={handleUserDeactivate}
                >
                    <UserX className="h-4 w-4" />
                    <span className="font-medium max-xs:hidden">Deactivate</span>
                </button>
                <button
                    className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-colors cursor-pointer"
                    onClick={handleUserDelete}
                >
                    <Trash2 className="h-4 w-4" />
                    <span className="font-medium max-xs:hidden">Delete</span>
                </button>
            </div>
        </div>
    );
};

export default Header;
