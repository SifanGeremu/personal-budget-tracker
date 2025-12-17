import React from "react";
import {
    LucideChartColumn,
    LucideReceipt,
    LucideChartPie,
    LucideSettings,
    LucideDollarSign,
    LucideCreditCard,
    LucideTag,
} from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ROUTES } from "@/routes/routePaths";

const CustomerSideBarNavLinks = [
    {
        id: "1",
        title: "Dashboard",
        icon: LucideChartColumn,
        link: ROUTES.CUSTOMER.dashboard,
    },
    {
        id: "2",
        title: "Transactions",
        icon: LucideReceipt,
        link: ROUTES.CUSTOMER.transactions,
    },
    {
        id: "3",
        title: "Analytics",
        icon: LucideChartPie,
        link: ROUTES.CUSTOMER.analytics,
    },
    {
        id: "4",
        title: "Categories",
        icon: LucideTag,
        link: ROUTES.CUSTOMER.categories,
    },
    {
        id: "5",
        title: "Payment",
        icon: LucideCreditCard,
        link: ROUTES.CUSTOMER.payment,
    },
    {
        id: "6",
        title: "Subsciptions",
        icon: LucideDollarSign,
        link: ROUTES.CUSTOMER.subscription,
    },
    {
        id: "7",
        title: "Settings",
        icon: LucideSettings,
        link: ROUTES.CUSTOMER.settings,
    },
];

const SideBar = ({ NavClassName, ButtonClassName, TitleClassName }) => {
    const location = useLocation();
    const activeTab = CustomerSideBarNavLinks.find((navLink) => navLink.link == location.pathname);

    const [ActiveId, SetActiveId] = useState(activeTab ? activeTab.id : "1");

    const Toggle = (ItemsId) => {
        if (ActiveId != ItemsId) {
            SetActiveId(ItemsId);
        }
    };

    return (
        <nav
            className={`relative flex-1 px-4 py-6 space-y-2 overflow-hidden bg-white z-[999] ${NavClassName}`}
        >
            {CustomerSideBarNavLinks.map((item) => (
                <Link
                    onClick={() => Toggle(item.id)}
                    key={item.id}
                    to={item.link}
                    className={` ${ActiveId === item.id ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg" : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"} ${ButtonClassName} sideBarButton w-full overflow-hidden flex items-center lg:justify-center my-3 px-4 py-3  text-sm font-medium rounded-xl hover:scale-[1.05] transition-[.5s] duration-200  `}
                >
                    <item.icon className=" h-5 w-5 sideBarIcon mr-3 lg:mr-0" />
                    <span className={`sideBarTitle lg:hidden ${TitleClassName}`}>{item.title}</span>
                </Link>
            ))}
        </nav>
    );
};

export default SideBar;
