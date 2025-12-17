import React from 'react';

const SubscriptionPlan = ({ title, price, period, features, isPopular, onChoose, icon }) => {
    return (
        <div className={`relative bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border-2 ${isPopular ? 'border-purple-200 ring-2 ring-purple-100' : 'border-gray-100'}`}>
            {isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-medium">Most Popular</span>
                </div>
            )}
            <div className="text-center mb-8">
                <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl ${
                        isPopular
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600'
                        : title === 'Premium'
                        ? 'bg-gradient-to-r from-orange-500 to-red-600'
                        : title === 'Starter'
                        ? 'bg-gradient-to-r from-gray-500 to-gray-600'
                        : ''
                    } flex items-center justify-center text-white`}
                    >

                    {icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
                <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-gray-900">{price}</span>
                    <span className="text-gray-500">/{period}</span>
                </div>
            </div>
            <ul className="space-y-4 mb-8">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check-big h-5 w-5 text-green-500 flex-shrink-0">
                            <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
                            <path d="m9 11 3 3L22 4"></path>
                        </svg>
                        <span className="text-gray-600">{feature}</span>
                    </li>
                ))}
            </ul>
            <button onClick={onChoose} className={`w-full py-3 px-6 rounded-xl font-medium transition-all duration-300 ${isPopular ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg hover:shadow-xl' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                {isPopular ? 'Upgrade Now' : 'Choose Plan'}
            </button>
        </div>
    );
};

export default SubscriptionPlan;