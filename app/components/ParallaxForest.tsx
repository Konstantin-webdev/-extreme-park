"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SocialProof from "./SocialProof";
import SocialLinks from "./SocialLinks";

interface ParallaxSceneProps {
    backgroundImage: string;
    treesImage: string;
    grassImage: string;
    children?: React.ReactNode;
    className?: string;
    speed?: {
        bg?: number;
        trees?: number;
        grass?: number;
    };
    // Дополнительный пропс для настройки высоты оверлея (по умолчанию 40%)
    overlayHeight?: string;
}

export default function ParallaxScene({
    backgroundImage,
    treesImage,
    grassImage,
    children,
    className = "",
    speed = { bg: 0.5, trees: 1.5, grass: -4 },
    overlayHeight = "40%",
}: ParallaxSceneProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const bgY = useTransform(scrollYProgress, [0, 1], [0, 60 * speed.bg!]);
    const treesY = useTransform(scrollYProgress, [0, 1], [0, 60 * speed.trees!]);
    const grassY = useTransform(scrollYProgress, [0, 1], [0, 60 * speed.grass!]);

    const titleY = useTransform(scrollYProgress, [0, 1], [0, 80]);

    const bgBlur = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1.5, 3]);
    const fogOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.3, 0.6]);

    return (
        <section
            ref={containerRef}
            className={`relative w-full h-screen overflow-hidden ${className}`}
        >
            {/* Фон */}
            <motion.div
                className="absolute inset-0 w-full h-full will-change-transform"
                style={{
                    backgroundImage: `url(${backgroundImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "bottom",
                    y: bgY,
                    filter: `blur(${bgBlur}px)`,
                }}
            />

            {/* Заголовок */}
            <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none px-4 z-10"
                style={{
                    y: titleY,
                }}
            >
                {children || (
                    <h1 className="font-heading uppercase text-5xl md:text-7xl text-white text-center leading-tight">
                        Погрузись в лес
                    </h1>
                )}
            </motion.div>

            {/* Деревья */}
            <motion.div
                className="absolute inset-0 w-full h-full will-change-transform z-20"
                style={{
                    backgroundImage: `url(${treesImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "bottom",
                    y: treesY,
                }}
            />

            {/* Трава */}
            <motion.div
                className="absolute inset-0 w-full h-full will-change-transform z-30"
                style={{
                    backgroundImage: `url(${grassImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "bottom",
                    y: grassY,
                }}
            />

            {/* Тёмный градиентный оверлей снизу (скрывает артефакты и плавно переходит в следующую секцию) */}
            <div
                className="absolute bottom-0 left-0 w-full pointer-events-none z-40"
                style={{
                    height: overlayHeight,
                    background: "linear-gradient(to bottom, transparent 0%, #0B0B0B 100%)",
                }}
            />

            {/* Туман (лёгкая вуаль) */}
            <motion.div
                className="absolute inset-0 pointer-events-none z-50"
                style={{
                    background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.4) 100%)",
                    opacity: fogOpacity,
                }}
            />

            {/* Социальные доказательства — левый нижний угол */}
            <SocialProof />
            <SocialLinks />
        </section>
    );
}