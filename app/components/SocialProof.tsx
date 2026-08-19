"use client";

import { motion } from "framer-motion";
import { Star, Users, ChevronRight } from "lucide-react";

const REVIEWS_URL =
    "https://yandex.ru/maps/11090/novotroitsk/?ll=58.321767%2C51.193420&mode=poi&poi%5Bpoint%5D=58.323888%2C51.191815&poi%5Buri%5D=ymapsbm1%3A%2F%2Forg%3Foid%3D107275363151&tab=reviews&z=15.65";

export default function SocialProof() {
    return (
        <motion.a
            href={REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 md:left-8 md:translate-x-0 z-[60] flex items-center gap-3 md:gap-4 text-xs md:text-sm lg:text-base bg-black/30 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2 rounded-full hover:bg-black/50 transition-colors duration-300 cursor-pointer group whitespace-nowrap"
        >
            <span className="flex items-center gap-1 md:gap-1.5">
                <Star className="w-3.5 h-3.5 md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-bold">4.9</span>
                <span className="text-white/60 hidden sm:inline">(127 отзывов)</span>
                <span className="text-white/60 sm:hidden">(127)</span>
            </span>

            <span className="w-px h-5 md:h-6 bg-white/30" />

            <span className="flex items-center gap-1 md:gap-1.5">
                <Users className="w-3.5 h-3.5 md:w-4 md:h-4 text-white/80" />
                <span className="hidden sm:inline">Более 10 000 гостей</span>
                <span className="sm:hidden">10 000+</span>
            </span>

            <ChevronRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-white/50 group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 hidden sm:inline-block" />
        </motion.a>
    );
}