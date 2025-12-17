import { authReducer } from "@/features/auth/store/reducer/authReducer";
import { customerReducer } from "@/features/customer/store/reducer/customerReducer";
import { adminReducer } from "@/features/admin/store/reducer/adminReducer";

// Root reducer object for configureStore
export const reducer = {
    ...authReducer,
    ...customerReducer,
    ...adminReducer,
};
