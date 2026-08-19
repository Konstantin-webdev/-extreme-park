"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import CountUp from "react-countup";
import {
    Phone,
    Users,
    CloudRain,
    Ruler,
    CalendarDays,
} from "lucide-react";

const stats = [
    { id: 1, value: 11, label: "Сезонов работы", suffix: "", icon: CalendarDays },
    { id: 2, value: 10000, label: "Гостей", suffix: "+", icon: Users },
    { id: 3, value: 5, label: "Метров высота", suffix: " м", icon: Ruler },
];

const features = [
    {
        id: 1,
        icon: Phone,
        title: "Бесплатное бронирование",
        desc: "Звони, записывайся, никакой предоплаты",
    },
    {
        id: 2,
        icon: Users,
        title: "Опытные инструкторы",
        desc: "Помогают на каждом этапе, обучают с нуля",
    },
    {
        id: 3,
        icon: CloudRain,
        title: "Работаем в любую погоду",
        desc: "Трассы безопасны при дожде и ветре",
    },
];

export default function AboutSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const yBg = useTransform(scrollYProgress, [0, 1], [0, -80]);
    const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
    const opacityBg = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.5, 0.3]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut" as const,
            },
        },
    };

    return (
        <section
            ref={sectionRef}
            id="about"
            className="relative w-full min-h-screen flex items-center overflow-hidden bg-[#0B0B0B]"
        >
            <motion.div
                className="absolute inset-0 bg-cover bg-center will-change-transform"
                style={{
                    backgroundImage: "url('/images/111.webp')",
                    y: yBg,
                    scale: scaleBg,
                    opacity: opacityBg,
                }}
            />

            <div className="absolute inset-0 bg-black/20" />

            {/* Ваши градиенты — я их вернул */}
            <div className="absolute top-0 left-0 w-full h-100 bg-linear-to-b from-[#0B0B0B] to-transparent pointer-events-none z-10" />
            <div className="absolute bottom-0 left-0 w-full h-100 bg-linear-to-t from-[#0B0B0B] to-transparent pointer-events-none z-10" />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
                >
                    <h2 className="font-heading uppercase text-3xl md:text-5xl lg:text-6xl text-white mb-4 tracking-wide">
                        О парке
                    </h2>
                    <p className="font-body text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed px-2">
                        Экстрим-парк в Новотроицке — это 11 сезонов адреналина, смеха и
                        семейного отдыха. Мы создали безопасное пространство для активного
                        досуга среди сосен.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto mb-20 md:mb-24"
                >
                    {features.map((feature) => (
                        <motion.div
                            key={feature.id}
                            variants={itemVariants}
                            whileHover={{ y: -8, transition: { duration: 0.3 } }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 text-center hover:border-yellow-500/50 transition-colors duration-300"
                        >
                            <feature.icon className="w-10 h-10 md:w-12 md:h-12 text-yellow-500 mx-auto mb-3 md:mb-4" />
                            <h3 className="font-heading text-lg md:text-xl text-white mb-2 uppercase">
                                {feature.title}
                            </h3>
                            <p className="font-body text-sm md:text-base text-gray-300">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto"
                >
                    {stats.map((stat) => (
                        <div
                            key={stat.id}
                            className="text-center bg-black/40 backdrop-blur-sm border border-white/10 rounded-xl py-6 px-3 md:py-8 md:px-4 hover:border-yellow-500/30 transition-colors duration-300"
                        >
                            <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading text-yellow-500 wrap-break-word">
                                {isInView ? (
                                    <CountUp
                                        start={0}
                                        end={stat.value}
                                        duration={2.5}
                                        suffix={stat.suffix || ""}
                                        useEasing
                                    />
                                ) : (
                                    "0"
                                )}
                            </div>
                            <div className="text-xs sm:text-sm md:text-base text-gray-400 mt-1 md:mt-2 uppercase tracking-wider">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}