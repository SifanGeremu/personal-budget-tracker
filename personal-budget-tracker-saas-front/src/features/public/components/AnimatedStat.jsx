import React, { useEffect, useMemo, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";

const AnimatedStat = ({ value, label }) => {
    const ref = useRef(null);
    // useInView hook detects when the element is visible on screen
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    // useMemo helps parse the complex value string only once
    const { number, prefix, suffix } = useMemo(() => {
        const valueStr = String(value);
        // Regex to separate prefix ($), number (2.5), and suffix (B+)
        const match = valueStr.match(/^([$]*)(\d+\.?\d*)(.*)/);
        if (!match) return { number: 0, prefix: "", suffix: "" };

        return {
            prefix: match[1] || "",
            number: parseFloat(match[2]),
            suffix: match[3] || "",
        };
    }, [value]);

    // motionValue to store and animate the numerical value
    const count = useMotionValue(0);

    // useTransform to format the animated number for display
    const rounded = useTransform(count, (latest) => {
        // For floating point numbers, show one decimal place. Otherwise, whole number.
        if (String(number).includes(".")) {
            return latest.toFixed(1);
        }
        return Math.round(latest);
    });

    useEffect(() => {
        if (isInView) {
            // Animate from 0 to the target number when in view
            const controls = animate(count, number, {
                duration: 2, // Animation duration
                ease: "easeOut", // Easing function
            });
            // Return a cleanup function to stop the animation if the component unmounts
            return () => controls.stop();
        }
    }, [isInView, count, number]);

    return (
        <div ref={ref} className="flex flex-col items-center space-y-2">
            <dt className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                {prefix}
                {/* The motion component displays the animated value */}
                <motion.span>{rounded}</motion.span>
                {suffix}
            </dt>
            <dd className="font-medium text-gray-600">{label}</dd>
        </div>
    );
};

export default AnimatedStat;
