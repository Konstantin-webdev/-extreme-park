"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import {
    TreePine,
    Users,
    Ruler,
    Clock,
    Sparkles,
    ArrowRight,
} from "lucide-react";
import BookingPopup from "./BookingPopup";

const trails = [
    {
        id: 1,
        title: "Детская трасса",
        age: "3+",
        height: "1.5 м",
        stages: 10,
        price: 400,
        description: "10 весёлых мостиков между деревьями, спуск по тросу 40 м.",
        image: "/images/trail-kids.webp",
        icon: Users,
        color: "from-green-400 to-emerald-500",
    },
    {
        id: 2,
        title: "Взрослая трасса",
        age: "10+ / рост 1.4 м",
        height: "5 м",
        stages: 11,
        price: 600,
        description: "Две трассы по 11 мостиков, спуск по тросу 70 м, настоящий экстрим.",
        image: "/images/trail-adults.webp",
        icon: TreePine,
        color: "from-orange-400 to-red-500",
    },
    {
        id: 3,
        title: "Семейный городок",
        age: "все возраста",
        height: "1 м",
        stages: 0,
        price: 350,
        description: "Беседки, мангалы, батуты, игры, качели — отдых для всей семьи.",
        image: "/images/trail-family.webp",
        icon: Sparkles,
        color: "from-blue-400 to-cyan-500",
    },
];

export default function TrailsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const yBg = useTransform(scrollYProgress, [0, 1], [0, -50]);
    const opacityBg = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.4, 0.2]);

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.25,
                delayChildren: 0.3,
            },
        },
    };

    const cardVariants: Variants = {
        hidden: {
            opacity: 0,
            y: 40,
            scale: 0.8,
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut" as const,
            },
        },
    };

    const handleBookingClick = () => {
        setIsPopupOpen(true);
    };

    return (
        <>
            <section
                ref={sectionRef}
                id="trails"
                className="relative w-full py-20 md:py-28 overflow-hidden bg-[#0B0B0B]"
            >
                {/* Верхний градиент — плавный вход */}
                <div className="absolute top-0 left-0 w-full h-16 bg-linear-to-b from-[#0B0B0B] to-transparent pointer-events-none z-10" />

                {/* Нижний градиент — плавный выход */}
                <div className="absolute bottom-0 left-0 w-full h-100 bg-linear-to-t from-[#0B0B0B] to-transparent pointer-events-none z-10" />

                {/* Параллакс-фон */}
                <motion.div
                    className="absolute inset-0 bg-cover bg-center will-change-transform opacity-20"
                    style={{
                        backgroundImage: "url('/images/111.webp')",
                        y: yBg,
                        opacity: opacityBg,
                    }}
                />
                <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/30 to-black/60" />

                {/* Контент */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center max-w-3xl mx-auto mb-16"
                    >
                        <h2 className="font-heading uppercase text-4xl md:text-6xl text-white mb-4 tracking-wide">
                            Наши трассы
                        </h2>
                        <p className="font-body text-lg md:text-xl text-gray-300 leading-relaxed">
                            Три уровня сложности — от лёгкого семейного отдыха до настоящего
                            адреналина на высоте 5 метров.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
                    >
                        {trails.map((trail) => (
                            <motion.div
                                key={trail.id}
                                variants={cardVariants}
                                whileHover={{
                                    y: -12,
                                    scale: 1.02,
                                    transition: { duration: 0.3 },
                                }}
                                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-yellow-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/10"
                            >
                                {/* Изображение */}
                                <div className="relative w-full h-56 overflow-hidden bg-black/30">
                                    <img
                                        src={trail.image}
                                        alt={trail.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>

                                {/* Контент карточки */}
                                <div className="p-6 text-center">
                                    <trail.icon className="w-12 h-12 text-yellow-500 mx-auto mb-3 group-hover:text-yellow-400 group-hover:scale-110 transition-all duration-300" />

                                    <h3 className="font-heading text-2xl text-white mb-2 uppercase tracking-wide group-hover:text-yellow-400 transition-colors duration-300">
                                        {trail.title}
                                    </h3>

                                    <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-300 mb-3">
                                        <span className="flex items-center gap-1">
                                            <Users className="w-4 h-4 text-yellow-500 group-hover:text-yellow-400 transition-colors" />{" "}
                                            {trail.age}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Ruler className="w-4 h-4 text-yellow-500 group-hover:text-yellow-400 transition-colors" />{" "}
                                            {trail.height}
                                        </span>
                                        {trail.stages > 0 && (
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-4 h-4 text-yellow-500 group-hover:text-yellow-400 transition-colors" />{" "}
                                                {trail.stages} этапов
                                            </span>
                                        )}
                                    </div>

                                    <p className="font-body text-gray-300 text-sm mb-4 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                                        {trail.description}
                                    </p>

                                    <div className="text-4xl font-heading text-yellow-500 mb-5 group-hover:text-yellow-400 group-hover:scale-110 transition-all duration-300">
                                        {trail.price} ₽
                                    </div>

                                    <button
                                        onClick={handleBookingClick}
                                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-full text-sm transition-all duration-300 shadow-lg group-hover:shadow-yellow-500/40 group-hover:scale-105"
                                    >
                                        Записаться
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Мини-гольф */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="mt-20 text-center max-w-2xl mx-auto"
                    >
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
                            <p className="text-lg text-gray-300">
                                🏌️‍♂️ Скоро открытие —{" "}
                                <span className="text-yellow-500 font-bold">мини-гольф</span>! Две
                                дорожки для всей семьи.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Попап для записи */}
            <BookingPopup
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
            />
        </>
    );
}