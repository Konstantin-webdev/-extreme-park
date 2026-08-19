"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Lenis from "@studio-freight/lenis";

export default function VideoHero() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [hasError, setHasError] = useState(false);

    // Плавный скролл
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        return () => lenis.destroy();
    }, []);

    // Воспроизведение видео
    useEffect(() => {
        const video = videoRef.current;
        if (!video || hasError) return;

        let isMounted = true;

        const start = async () => {
            try {
                if (video.readyState >= 2) {
                    await video.play();
                } else {
                    const onCanPlay = () => {
                        if (isMounted) video.play().catch(() => { });
                        video.removeEventListener("canplay", onCanPlay);
                    };
                    video.addEventListener("canplay", onCanPlay);
                }
            } catch {
                if (isMounted) setHasError(true);
            }
        };

        start();

        return () => {
            isMounted = false;
            video.pause();
        };
    }, [hasError]);

    const scrollToBooking = () => {
        document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="relative w-full h-screen overflow-hidden bg-black">
            {/* Верхний градиент — плавный переход из предыдущей секции */}
            <div className="absolute top-0 left-0 w-full h-48 bg-linear-to-b from-[#0B0B0B] to-transparent pointer-events-none z-10" />

            {/* Видеофон */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                {!hasError ? (
                    <video
                        ref={videoRef}
                        muted
                        playsInline
                        loop
                        className="absolute inset-0 w-full h-full object-cover"
                        onError={() => setHasError(true)}
                    >
                        <source src="/videos/hero.mp4" type="video/mp4" />
                    </video>
                ) : (
                    <div className="absolute inset-0 bg-linear-to-br from-green-800 to-green-600" />
                )}
                {/* Затемнение для читаемости */}
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Контент */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4 text-center">


                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-4xl"
                >
                    <h1 className="font-heading uppercase text-5xl md:text-7xl font-bold mb-4 leading-tight">
                        Будь в движении
                    </h1>
                    <p className="font-body text-xl md:text-2xl font-light mb-8 text-gray-200">
                        Каждый спуск — это эмоция. Каждый визит — приключение.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <button
                        onClick={scrollToBooking}
                        className="px-8 py-4 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-full text-lg transition-all duration-300 shadow-lg hover:scale-105 hover:shadow-yellow-500/30"
                    >
                        Забронировать сейчас
                    </button>
                </motion.div>

                {/* Маленькая подпись внизу */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="absolute bottom-20 text-xs text-white/40 tracking-widest uppercase"
                >
                    Экстрим-парк в Новотроицке
                </motion.p>
            </div>

            {/* Нижний градиент — плавный переход к футеру */}
            <div className="absolute bottom-0 left-0 w-full h-48 bg-linear-to-t from-[#0B0B0B] to-transparent pointer-events-none z-10" />
        </section>
    );
}