import React from "react";
import Testimonials from "@/core/sections/Testimonials";
import HeroSection from "../components/HeroSection";
import Features from "../components/Features";
import Pricing from "../components/Pricing";

const LandingPage = () => {
    return (
        <>
            <HeroSection />
            <Features />
            <Pricing/>
            <Testimonials />
        </>
    );
};
export default LandingPage;
