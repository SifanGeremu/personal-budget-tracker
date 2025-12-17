import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import AnimatedStat from "./AnimatedStat";
import { Link } from "react-router";
import { ROUTES } from "@/routes/routePaths";

const HeroSection = () => {
    // Animation variants for the container to stagger children
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.3,
            },
        },
    };

    // Animation variants for children (slide in from bottom)
    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeInOut",
            },
        },
    };

    const stats = [
        { value: "50K+", label: "Active Users" },
        { value: "$2.5B+", label: "Money Tracked" },
        { value: "85%", label: "Users Save More" },
        { value: "4.9", label: "App Store Rating" },
    ];

    return (
        <section className="mx-auto max-w-7xl flex flex-col justify-center px-8 py-20">
            <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-32">
                <motion.div
                    initial="hidden"
                    // Animate when the component is in view
                    whileInView="visible"
                    // Ensures the animation only runs once
                    viewport={{ once: true }}
                    variants={containerVariants}
                    className="flex flex-col items-center"
                >
                    {/* Main Headline */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl lg:text-7xl font-bold leading-tight"
                    >
                        <span>Take Control of</span>
                        <br/>
                        {/* Gradient text for "Your Finances" */}
                        <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                            Your Finances
                        </span>
                    </motion.h1>

                    {/* Sub-headline */}
                    <motion.p
                        variants={itemVariants}
                        className="mt-6 max-w-3xl text-xl lg:text-2xl leading-relaxed text-gray-600"
                    >
                        The most beautiful and intelligent way to manage your money. Track expenses,
                        set goals, and build wealth with confidence.
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-10 flex flex-wrap items-center justify-center gap-8"
                    >
                        <Link
                            to={ROUTES.AUTH.register}
                            className="flex items-center gap-2 px-8 py-4 rounded-md bg-gradient-to-r from-purple-600 to-indigo-600 text-lg font-semibold text-white shadow-sm transition-transform hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                        >
                            Start Free Trial <ArrowRight className="h-4 w-4" />
                        </Link>
                        <a
                            href="#"
                            className="flex items-center gap-2 px-8 py-4 rounded-md text-lg font-semibold border border-gray-100 hover:shadow-xl transition-shadow"
                        >
                            <Play className="h-5 w-5 text-gray-500" /> Watch Demo
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            {/* Stats Section */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="grid grid-cols-2 gap-8 lg:grid-cols-4"
            >
                {stats.map((stat, index) => (
                    <AnimatedStat key={index} value={stat.value} label={stat.label} />
                ))}
            </motion.div>
            {/* <div className="max-w-7xl sm:px-6 lg:px-8">
            </div> */}
        </section>
    );
};
export default HeroSection;
