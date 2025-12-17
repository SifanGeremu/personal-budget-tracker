import { CircleArrowUp, CircleArrowDown, ArrowLeftRight } from "lucide-react";

export const TRANSACTION_TYPES = {
    income: {
        sign: "+",
        icon: CircleArrowUp,
        color: "text-emerald-600",
    },
    expense: {
        sign: "-",
        icon: CircleArrowDown,
        color: "text-red-600",
    },
    transfer: {
        sign: "=",
        icon: ArrowLeftRight,
        color: "text-blue-600",
    },
};
