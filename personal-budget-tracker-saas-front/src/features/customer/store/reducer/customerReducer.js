// api reducers
import { customerApi } from "../../api/customerApi";
import { transactionApi } from "../../api/transactionApi";
import { billsApi } from "../../api/billsApi";
import { budgetApi } from "../../api/budgetApi";
import { categoryApi } from "../../api/categoryApi";
import { analyticsApi } from "../../api/analyticsApi";
import { subscriptionApi } from "../../api/subscriptionApi";

export const customerReducer = {
    [customerApi.reducerPath]: customerApi.reducer,
    [transactionApi.reducerPath]: transactionApi.reducer,
    [billsApi.reducerPath]: billsApi.reducer,
    [budgetApi.reducerPath]: budgetApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
    [analyticsApi.reducerPath]: analyticsApi.reducer,
    [subscriptionApi.reducerPath]: subscriptionApi.reducer,
};
