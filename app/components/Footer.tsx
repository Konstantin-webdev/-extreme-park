"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MapPin, ChevronUp } from "lucide-react";
import BookingPopup from "./BookingPopup";
import { VkIcon } from "./Icons";

const currentYear = new Date().getFullYear();

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const isInView = useInView(footerRef, { once: true, margin: "-100px" });
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleBookingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setIsPopupOpen(true);
    };

    return (
        <>
            <footer
                ref={footerRef}
                className="relative w-full bg-[#0B0B0B] border-t border-white/5 pt-16 pb-6 overflow-hidden"
            >
                {/* Верхний градиент для плавного перехода */}
                <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-t from-transparent to-[#0B0B0B] pointer-events-none -mt-32" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
                        transition={{ duration: 0.8 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {/* Колонка 1: Бренд и описание */}
                        <div className="col-span-1">
                            <h3 className="font-heading uppercase text-2xl text-yellow-500 mb-3">
                                Экстрим-парк
                            </h3>
                            <p className="font-body text-gray-400 text-sm leading-relaxed max-w-xs">
                                Верёвочные трассы, зиплайн, семейный отдых в сосновом лесу Новотроицка.
                            </p>
                        </div>

                        {/* Колонка 2: Разделы */}
                        <div className="col-span-1">
                            <h4 className="font-heading uppercase text-sm text-white/60 tracking-wider mb-4">
                                Разделы
                            </h4>
                            <ul className="space-y-2 text-sm">
                                {[
                                    { name: "О парке", href: "#about" },
                                    { name: "Трассы", href: "#trails" },
                                    { name: "Отзывы", href: "#reviews" },
                                    { name: "Бронирование", href: "#booking", isBooking: true },
                                ].map((link) => (
                                    <li key={link.name}>
                                        {link.isBooking ? (
                                            <a
                                                href={link.href}
                                                onClick={handleBookingClick}
                                                className="text-gray-400 hover:text-yellow-400 transition-colors duration-300 cursor-pointer"
                                            >
                                                {link.name}
                                            </a>
                                        ) : (
                                            <a
                                                href={link.href}
                                                className="text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                                            >
                                                {link.name}
                                            </a>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Колонка 3: Контакты и соцсети */}
                        <div className="col-span-1">
                            <h4 className="font-heading uppercase text-sm text-white/60 tracking-wider mb-4">
                                Контакты
                            </h4>
                            <ul className="space-y-3 text-sm mb-6">
                                <li className="flex items-start gap-3 text-gray-300">
                                    <Phone className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />
                                    <a
                                        href="tel:+79033648221"
                                        className="hover:text-yellow-400 transition-colors"
                                    >
                                        +7 (903) 364-82-21
                                    </a>
                                </li>
                                <li className="flex items-start gap-3 text-gray-300">
                                    <MapPin className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />
                                    <span>Новотроицк, лесной массив</span>
                                </li>
                            </ul>

                            {/* VK */}
                            <div className="flex items-center gap-3">
                                <span className="text-xs text-white/40 tracking-wider uppercase">
                                    Мы в VK
                                </span>
                                <a
                                    href="https://vk.ru/parkntsk"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-white/5 hover:bg-white/10 rounded-full p-2 transition-colors duration-300 text-gray-400 hover:text-yellow-400"
                                    aria-label="VK"
                                >
                                    <VkIcon className="w-5 h-5" />
                                </a>
                            </div>

                            {/* Кнопка наверх */}
                            <button
                                onClick={scrollToTop}
                                className="flex items-center gap-2 text-sm text-gray-400 hover:text-yellow-400 transition-colors duration-300 mt-4"
                            >
                                <ChevronUp className="w-4 h-4" />
                                Наверх
                            </button>
                        </div>
                    </motion.div>

                    {/* Копирайт */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: isInView ? 1 : 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="mt-12 pt-6 border-t border-white/5 text-center text-xs text-gray-500"
                    >
                        &copy; {currentYear} Экстрим-парк в Новотроицке. Все права защищены.
                    </motion.div>
                </div>
            </footer>

            {/* Попап для записи */}
            <BookingPopup
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
            />
        </>
    );
}