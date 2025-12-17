import { Card, CardContent } from "../../../core/components/ui/card";

import {
    DollarSign,
    Zap,
    Crown,
    Calendar,
    CreditCard,
    Star,
    
} from "lucide-react";
import SubscriptionPlan from "../components/SubscriptionPlan";

export default function SubscriptionPage() {
    const cards = [
        {
            mainicon: <Calendar/>,
            title: "Current Plan",
             type: "current",
            description: "Free",
            maincolor: "p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-600",
            sidecolor: "text-sm font-medium text-blue-600",
        },
        {
            mainicon: <DollarSign/>,
            title: "Potential Savings",
            description: "$240/year",
            type: "Savings",
            maincolor: "p-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600",
            sidecolor: "text-sm font-medium text-green-600",
        },
        {
            mainicon: <CreditCard/>,
            title: "Premium Features",
            description: "Unlock All",
            type: "Features",
            maincolor: "p-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600",
            sidecolor: "text-sm font-medium text-purple-600",
        },
    ];
    const plans = [
        {
            icon: <Star/>,
            title: "Starter",
            price: "$9.99",
            period: "month",
            features: [
                "Track up to 10 subscriptions",
                "Basic analytics",
                "Email notifications",
                "Mobile app access",
            ],
            isPopular: false,
        },
        {
            icon:<Crown/>,
            title: "Pro",
            price: "$19.99",
            period: "month",
            features: [
                "Unlimited subscriptions",
                "Advanced analytics",
                "Smart alerts",
                "Budget forecasting",
                "Priority support",
            ],
            isPopular: true,
        },
        {
            icon: <Zap/>,
            title: "Premium",
            price: "$29.99",
            period: "month",
            features: [
                "Everything in Pro",
                "AI-powered insights",
                "Custom categories",
                "Export data",
                "Team sharing",
                "White-label reports",
            ],
            isPopular: false,
        },
    ];

    const handleChoosePlan = (title) => {
        console.log(`Chosen plan: ${title}`);
    };
    return (
        <>
            <section className="p-6 space-y-8 bg-gray-50 min-h-screen">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            <span>Upgrade Plans</span>
                        </h1>
                        <p className="text-gray-600 mt-1">
                            <span>
                                Choose the perfect plan to enhance your financial management
                            </span>
                        </p>
                    </div>
                </div>
                {/* Stats Cards */}
                <div className=" grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {cards.map((card, index) => (
                        <Card key={index} className={`hover:shadow-lg transition-all duration-300`}>
                            <CardContent className="bg-white rounded-2xl p-6  ">
                                <div className="flex items-center justify-between mb-4 text-white">
                                    <div className={card.maincolor}>
                                        {card.mainicon}
                                    </div>
                                    <div className={card.sidecolor}>
                                        <span>{card.type}</span>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-sm font-medium text-gray-600 mb-1">
                                        <span>{card.title}</span>
                                    </h3>
                                    <p className="text-2xl font-bold text-gray-900">
                                        <span>{card.description}</span>
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
                 {/* <div className="grid md:grid-cols-3 grid-cols-1 gap-4 mb-8">
                                    {cards.map((card, index) => (
                                        <Card key={index}>
                                            <CardContent className="flex flex-col items-start py-5">
                                              <div className="flex justify-between mb-6">
                                                       <div className={card.maincolor}>
                                        <card.mainicon className="lucide lucide-dollar-sign h-6 w-6 text-white" />
                                    </div>
                                                 
                                                <h3 className="text-sm text-gray-500 ml-36 ">{card.title}</h3>
                                              </div>
                                               
                                                <p className="text-xl font-bold">{card.description}</p> 
                                                                                            </CardContent>
                                        </Card>
                                    ))}
                                </div> */}


                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
                <SubscriptionPlan
                    key={index}
                    
                    title={plan.title}
                    icon={plan.icon}
                    price={plan.price}
                    period={plan.period}
                    features={plan.features}
                    isPopular={plan.isPopular}
                    onChoose={() => handleChoosePlan(plan.title)}
                />
            ))}
        </div>
            </section>
        </>
    );
}
