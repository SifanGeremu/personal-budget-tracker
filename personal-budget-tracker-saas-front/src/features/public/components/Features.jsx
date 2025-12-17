import { ChartColumn, Shield, Smartphone, Target } from "lucide-react";
import React from "react";

const Features = () => {
    return (
        <section id="features" className="py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent text-center">
                        <span>Everything you need to</span>
                        <br /> <span>manage your money</span>
                    </h2>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto text-center mt-8 mb-16">
                        <span>
                            "Powerful features designed to make financial management effortless and
                            enjoyable."
                        </span>
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="group p-8 bg-white/60 backdrop-blur-sm border border-slate-200/60 rounded-3xl hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 hover:scale-105">
                        <div className="flex items-start gap-6">
                            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl shadow-lg shadow-indigo-500/25 group-hover:shadow-xl group-hover:shadow-indigo-500/30 transition-all duration-300">
                                <ChartColumn className=" w-8 h-8 text-white" />
                            </div>
                            <div className="flex-1 space-y-3">
                                <h3 className=" text-2xl font-bold text-slate-900">
                                    Smart Tracking
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Automatically categorize and track all your expenses with
                                    AI-powered insights.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="group p-8 bg-white/60 backdrop-blur-sm border border-slate-200/60 rounded-3xl hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 hover:scale-105">
                        <div className="flex items-start gap-6">
                            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl shadow-lg shadow-indigo-500/25 group-hover:shadow-xl group-hover:shadow-indigo-500/30 transition-all duration-300">
                                <Target className="w-8 h-8 text-white" />
                            </div>
                            <div className="flex-1 space-y-3">
                                <h3 className=" text-2xl font-bold text-slate-900">
                                    Financial Goals
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Set and achieve your financial goals with personalized
                                    recommendations.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="group p-8 bg-white/60 backdrop-blur-sm border border-slate-200/60 rounded-3xl hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 hover:scale-105">
                        <div className="flex items-start gap-6">
                            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl shadow-lg shadow-indigo-500/25 group-hover:shadow-xl group-hover:shadow-indigo-500/30 transition-all duration-300">
                                <Shield className="w-8 h-8 text-white" />
                            </div>
                            <div className="flex-1 space-y-3">
                                <h3 className=" text-2xl font-bold text-slate-900">
                                    Bank-Level Security
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Your data is protected with enterprise-grade encryption and
                                    security.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="group p-8 bg-white/60 backdrop-blur-sm border border-slate-200/60 rounded-3xl hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 hover:scale-105">
                        <div className="flex items-start gap-6">
                            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl shadow-lg shadow-indigo-500/25 group-hover:shadow-xl group-hover:shadow-indigo-500/30 transition-all duration-300">
                                <Smartphone className=" w-8 h-8 text-white" />
                            </div>
                            <div className="flex-1 space-y-3">
                                <h3 className=" text-2xl font-bold text-slate-900">Mobile First</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Manage your finances on the go with our beautiful mobile
                                    experience.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
