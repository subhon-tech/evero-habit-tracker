"use client";

import { motion } from "framer-motion";

interface GrowthTreeProps {
    level: number; // 0 to 100
}

export function GrowthTree({ level }: GrowthTreeProps) {
    // Clamp level between 0 and 100
    const l = Math.max(0, Math.min(100, level));

    // Derive visual properties from level
    const trunkHeight = 30 + (l / 100) * 30; // 30 to 60
    const treeScale = 0.6 + (l / 100) * 0.4; // 0.6 to 1.0
    const branchCount = Math.floor((l / 100) * 5); // 0 to 5 branch pairs
    const foliageOpacity = 0.3 + (l / 100) * 0.7; // 0.3 to 1.0
    const greenIntensity = l; // used for color interpolation

    // Interpolate green color from dull to vivid
    const trunkColor = "#5D4E37";
    const baseGreen = `hsl(${145 + greenIntensity * 0.15}, ${30 + greenIntensity * 0.5}%, ${20 + greenIntensity * 0.15}%)`;
    const lightGreen = `hsl(${140 + greenIntensity * 0.2}, ${40 + greenIntensity * 0.4}%, ${30 + greenIntensity * 0.2}%)`;
    const accentGreen = `hsl(${135}, ${50 + greenIntensity * 0.3}%, ${40 + greenIntensity * 0.1}%)`;

    return (
        <motion.svg
            width="120"
            height="140"
            viewBox="0 0 120 140"
            animate={{ scale: treeScale }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="drop-shadow-lg"
        >
            {/* Ground */}
            <motion.ellipse
                cx="60"
                cy="132"
                rx={25 + l * 0.1}
                ry="6"
                fill="hsl(145, 20%, 25%)"
                opacity={0.4}
                animate={{ rx: 25 + l * 0.1 }}
                transition={{ duration: 0.8 }}
            />

            {/* Trunk */}
            <motion.rect
                x="55"
                y={130 - trunkHeight}
                width="10"
                rx="3"
                fill={trunkColor}
                animate={{ height: trunkHeight }}
                transition={{ type: "spring", stiffness: 80, damping: 12 }}
            />

            {/* Branches (small lines) */}
            {Array.from({ length: branchCount }).map((_, i) => {
                const y = 130 - trunkHeight + 10 + i * (trunkHeight / 6);
                const side = i % 2 === 0 ? -1 : 1;
                const length = 8 + (branchCount - i) * 2;
                return (
                    <motion.line
                        key={`branch-${i}`}
                        x1="60"
                        y1={y}
                        x2={60 + side * length}
                        y2={y - 4}
                        stroke={trunkColor}
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                    />
                );
            })}

            {/* Foliage layers (triangles stacked) */}
            {l > 5 && (
                <motion.polygon
                    points="60,20 30,75 90,75"
                    fill={baseGreen}
                    opacity={foliageOpacity}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                        scale: 1,
                        opacity: foliageOpacity,
                        y: 130 - trunkHeight - 55,
                    }}
                    transition={{ type: "spring", stiffness: 80, damping: 14 }}
                    style={{ transformOrigin: "60px 50px" }}
                />
            )}

            {l > 25 && (
                <motion.polygon
                    points="60,10 25,60 95,60"
                    fill={lightGreen}
                    opacity={foliageOpacity * 0.9}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                        scale: 1,
                        opacity: foliageOpacity * 0.9,
                        y: 130 - trunkHeight - 60,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 80,
                        damping: 14,
                        delay: 0.15,
                    }}
                    style={{ transformOrigin: "60px 35px" }}
                />
            )}

            {l > 50 && (
                <motion.polygon
                    points="60,2 32,45 88,45"
                    fill={accentGreen}
                    opacity={foliageOpacity * 0.85}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                        scale: 1,
                        opacity: foliageOpacity * 0.85,
                        y: 130 - trunkHeight - 62,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 80,
                        damping: 14,
                        delay: 0.3,
                    }}
                    style={{ transformOrigin: "60px 25px" }}
                />
            )}

            {/* Star / ornament at top when > 80% */}
            {l > 80 && (
                <motion.circle
                    cx="60"
                    cy={130 - trunkHeight - 65}
                    r="4"
                    fill="#FFD700"
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.3, 1] }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    filter="url(#glow)"
                />
            )}

            {/* Glow filter for star */}
            <defs>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>
        </motion.svg>
    );
}
