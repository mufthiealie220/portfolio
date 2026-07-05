'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ScrollRevealProps {
    children: ReactNode;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right';
}

export default function ScrollReveal({
    children,
    delay = 0,
    direction = 'up',
}: ScrollRevealProps) {
    const initialVariants = {
        up: { opacity: 0, y: 50 },
        down: { opacity: 0, y: -50 },
        left: { opacity: 0, x: 50 },
        right: { opacity: 0, x: -50 },
    };

    return (
        <motion.div
            initial={initialVariants[direction]}
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.2,
            }}
            transition={{
                duration: 0.6,
                delay,
                ease: 'easeOut',
            }}
        >
            {children}
        </motion.div>
    );
}