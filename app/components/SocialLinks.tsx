"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { VkIcon } from "./Icons"; // <-- импорт из общего файла

export default function SocialLinks() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="fixed top-6 right-6 z-999 flex items-center gap-2"
        >
            <a
                href="tel:+79033648221"
                className="flex items-center gap-2 text-sm md:text-base bg-black/50 backdrop-blur-md px-4 py-2 rounded-full hover:bg-black/70 transition-colors duration-300 text-white border border-white/10 shadow-lg"
            >
                <Phone className="w-4 h-4" />
                <span className="font-medium hidden sm:inline">+7 (903) 364-82-21</span>
                <span className="font-medium sm:hidden">Позвонить</span>
            </a>

            <a
                href="https://vk.ru/parkntsk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm md:text-base bg-black/50 backdrop-blur-md px-4 py-2 rounded-full hover:bg-black/70 transition-colors duration-300 text-white border border-white/10 shadow-lg"
            >
                <VkIcon className="w-4 h-4" />
                <span className="font-medium hidden sm:inline">VK</span>
            </a>
        </motion.div>
    );
}