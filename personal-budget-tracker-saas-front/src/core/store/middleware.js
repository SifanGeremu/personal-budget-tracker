import { authMiddleware } from "@/features/auth/store/middleware/authMiddleware";
import { customerMiddleware } from "@/features/customer/store/middleware/customerMiddleware";
import { adminMiddleware } from "@/features/admin/store/middleware/adminMiddleware";

export const middleware = (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(...authMiddleware, ...customerMiddleware, ...adminMiddleware);
};
