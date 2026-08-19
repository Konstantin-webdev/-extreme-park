"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const images = [
    "/images/gallery/photo1.webp",
    "/images/gallery/photo2.webp",
    "/images/gallery/photo3.webp",
    "/images/gallery/photo4.webp",
    "/images/gallery/photo5.webp",
];

export default function FullscreenReviews() {
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

    return (
        <section
            ref={sectionRef}
            id="reviews"
            className="relative w-full h-screen overflow-hidden bg-black"
        >
            {/* Верхний градиент — плавный переход из TrailsSection */}
            <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-b from-[#0B0B0B] to-transparent pointer-events-none z-10" />

            {/* Слайдер */}
            <Swiper
                modules={[Autoplay, EffectFade]}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                loop
                speed={1200}
                className="w-full h-full"
            >
                {images.map((src, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="w-full h-full bg-cover bg-center"
                            style={{ backgroundImage: `url(${src})` }}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Затемнение по кругу */}
            <div
                className="absolute inset-0 pointer-events-none z-5"
                style={{
                    background:
                        "radial-gradient(circle at center, transparent 10%, rgba(0,0,0,1) 100%)",
                }}
            />

            {/* Блок с отзывами */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 40 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute inset-0 flex items-center justify-center px-4 z-10"
            >
                <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl">
                    <h2 className="font-heading uppercase text-3xl md:text-4xl text-white text-center mb-6">
                        Отзывы наших гостей
                    </h2>

                    <div className="relative w-full overflow-hidden rounded-xl">
                        <div
                            className="relative w-full"
                            style={{ paddingBottom: "75%", height: 0 }}
                        >
                            <iframe
                                src="https://yandex.ru/maps-reviews-widget/107275363151?comments"
                                className="absolute top-0 left-0 w-full h-full rounded-xl"
                                style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                                allowFullScreen
                            />
                        </div>
                        <a
                            href="https://yandex.ru/maps/org/veryovochny_park/107275363151/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-center text-[10px] text-white/60 hover:text-white/90 transition-colors mt-2"
                        >
                            Верёвочный парк на карте Новотроицка — Яндекс Карты
                        </a>
                    </div>
                </div>
            </motion.div>

            {/* Нижний градиент — плавный переход к Hero */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-[#0B0B0B] to-transparent pointer-events-none z-10" />
        </section>
    );
}