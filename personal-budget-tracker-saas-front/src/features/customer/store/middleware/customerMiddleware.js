import { analyticsApi } from "../../api/analyticsApi";
import { billsApi } from "../../api/billsApi";
import { transactionApi } from "../../api/transactionApi";
import { customerApi } from "../../api/customerApi";
import { categoryApi } from "../../api/categoryApi";
import { budgetApi } from "../../api/budgetApi";
import { subscriptionApi } from "../../api/subscriptionApi";

export const customerMiddleware = [
    customerApi.middleware,
    transactionApi.middleware,
    billsApi.middleware,
    budgetApi.middleware,
    categoryApi.middleware,
    analyticsApi.middleware,
    subscriptionApi.middleware,
];
