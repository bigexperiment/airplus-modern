"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  subtitle: string;
  image: string;
  primaryHref: string;
  secondaryHref: string;
};

export default function Hero({ title, subtitle, image, primaryHref, secondaryHref }: Props) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10">
      <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/60 to-black/20 z-10" />
      <Image src={image} alt="Himalayan landscape" width={2400} height={1200} className="w-full h-[56svh] object-cover" priority />
      <div className="absolute inset-0 z-20 flex items-end">
        <div className="p-6 md:p-12 max-w-4xl">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl md:text-6xl font-semibold leading-tight text-white mb-3">
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-white/90 mb-6"
          >
            {subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-3"
          >
            <Link href={primaryHref} className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition">
              Explore Treks
            </Link>
            <Link href={secondaryHref} className="px-6 py-3 rounded-full glass text-foreground font-medium hover:opacity-90 transition">
              Cultural Tours
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
