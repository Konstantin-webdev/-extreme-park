"use client";

import { motion } from "framer-motion";

interface AnimatedTextProps {
    text: string;
    className?: string;
    delay?: number;    // задержка перед появлением (по умолчанию 0.2)
    duration?: number; // длительность анимации (по умолчанию 0.8)
}

export default function AnimatedText({
    text,
    className = "",
    delay = 0.2,
    duration = 0.8,
}: AnimatedTextProps) {
    return (
        <motion.h1
            className={className}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, delay, ease: "easeOut" }}
        >
            {text}
        </motion.h1>
    );
}