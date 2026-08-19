"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Phone, X } from "lucide-react";
import { VkIcon } from "./Icons"; // <-- импорт из общего файла

interface BookingPopupProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function BookingPopup({ isOpen, onClose }: BookingPopupProps) {
    const handlePhone = () => {
        window.location.href = "tel:+79033648221";
    };

    const handleVK = () => {
        window.open("https://vk.ru/parkntsk", "_blank");
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-9999"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10000 w-[90%] max-w-sm bg-[#0B0B0B] border border-white/10 rounded-2xl p-6 shadow-2xl"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-3 right-3 text-gray-500 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h3 className="font-heading uppercase text-2xl text-white text-center mb-2">
                            Записаться
                        </h3>
                        <p className="text-gray-400 text-sm text-center mb-6">
                            Свяжитесь с нами удобным способом
                        </p>

                        <div className="space-y-3">
                            <button
                                onClick={handlePhone}
                                className="w-full flex items-center justify-center gap-3 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3.5 rounded-xl transition-colors text-base"
                            >
                                <Phone className="w-5 h-5" />
                                Позвонить
                            </button>

                            <button
                                onClick={handleVK}
                                className="w-full flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 rounded-xl transition-colors border border-white/10 text-base"
                            >
                                <VkIcon className="w-5 h-5" />
                                Написать в VK
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}