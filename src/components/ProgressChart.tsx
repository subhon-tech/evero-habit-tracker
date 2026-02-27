"use client";

import { useHabits } from "@/lib/habits";
import { useMemo } from "react";
import { motion } from "framer-motion";

export function ProgressChart() {
    const { habits } = useHabits();

    // Calculate completions for the last 14 days
    const data = useMemo(() => {
        const today = new Date();
        const result = [];
        for (let i = 13; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split("T")[0];

            const completedCount = habits.filter(h => h.completions[dateStr]).length;
            const percentage = habits.length > 0 ? (completedCount / habits.length) * 100 : 0;

            result.push({
                date: dateStr,
                percentage,
                dayLabel: date.toLocaleDateString("en-US", { weekday: "narrow" })
            });
        }
        return result;
    }, [habits]);

    // Graph measurements
    const viewBoxWidth = 400;
    const viewBoxHeight = 80;
    const paddingX = 16;
    const paddingY = 16;

    const chartWidth = viewBoxWidth - paddingX * 2;
    const chartHeight = viewBoxHeight - paddingY * 2;

    const points = data.map((d, index) => {
        const x = paddingX + (index / (data.length - 1)) * chartWidth;
        // Clamp height slightly so 100% and 0% aren't completely cropped
        const y = paddingY + chartHeight - (d.percentage / 100) * chartHeight;
        return { x, y, ...d };
    });

    // Create smooth bezier curve path
    const pathData = points.reduce((acc, point, i, a) => {
        if (i === 0) return `M ${point.x},${point.y}`;

        const prev = a[i - 1];
        // Control points for smooth curve
        const cp1x = prev.x + (point.x - prev.x) / 2;
        const cp1y = prev.y;
        const cp2x = prev.x + (point.x - prev.x) / 2;
        const cp2y = point.y;

        return `${acc} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${point.x},${point.y}`;
    }, "");

    // Area path string (to fill under the curve)
    // Create a closed path that drops to the bottom of the chart
    const areaPathData = `${pathData} L ${points[points.length - 1].x},${viewBoxHeight - paddingY + 2} L ${points[0].x},${viewBoxHeight - paddingY + 2} Z`;

    const latestPercentage = data[data.length - 1]?.percentage || 0;

    return (
        <div className="w-full flex flex-col h-full">
            <div className="flex items-center justify-between mb-2">
                <div className="flex flex-col">
                    <h3 className="text-[10px] font-black text-forest-700 uppercase tracking-[0.3em]">Performance</h3>
                    <span className="text-[9px] text-sage-400 font-bold mt-0.5">Last 14 Days</span>
                </div>
                <div className="text-right">
                    <span className="text-base font-black text-forest-900">{Math.round(latestPercentage)}%</span>
                    <p className="text-[8px] font-bold text-sage-400 uppercase tracking-widest mt-0.5">Today</p>
                </div>
            </div>

            <div className="flex-1 w-full relative group">
                {habits.length === 0 ? (
                    <div className="h-16 w-full flex items-center justify-center bg-cream-50/50 rounded-2xl border border-cream-100">
                        <div className="text-[10px] font-bold text-sage-400 uppercase tracking-widest">Awaiting Data</div>
                    </div>
                ) : (
                    <div className="w-full h-full relative" style={{ minHeight: "70px", maxHeight: "85px" }}>
                        <svg viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`} className="w-full h-full overflow-visible" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="gradientArea" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#84B179" stopOpacity="0.4" />
                                    <stop offset="100%" stopColor="#84B179" stopOpacity="0" />
                                </linearGradient>
                            </defs>

                            {/* Grid lines */}
                            <line x1={paddingX} y1={paddingY} x2={viewBoxWidth - paddingX} y2={paddingY} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                            <line x1={paddingX} y1={paddingY + chartHeight / 2} x2={viewBoxWidth - paddingX} y2={paddingY + chartHeight / 2} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
                            <line x1={paddingX} y1={viewBoxHeight - paddingY} x2={viewBoxWidth - paddingX} y2={viewBoxHeight - paddingY} stroke="#E2E8F0" strokeWidth="1" />

                            {/* Area fill */}
                            <motion.path
                                d={areaPathData}
                                fill="url(#gradientArea)"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            />

                            {/* Line path */}
                            <motion.path
                                d={pathData}
                                fill="none"
                                stroke="#237227"
                                strokeWidth="1"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{ duration: 1.2, ease: "easeInOut" }}
                            />

                            {/* Data points */}
                            {points.map((p, i) => (
                                <g key={i} className="group/point">
                                    <motion.circle
                                        cx={p.x}
                                        cy={p.y}
                                        r="1.5"
                                        fill="#fff"
                                        stroke="#237227"
                                        strokeWidth="1"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ duration: 0.2, delay: 0.5 + i * 0.03 }}
                                        className="transition-all duration-300 group-hover/point:r-3 group-hover/point:stroke-[1.5px]"
                                    />
                                    {/* Tooltip emulation (visible on hover) */}
                                    <text
                                        x={p.x}
                                        y={p.y - 10}
                                        textAnchor="middle"
                                        className="text-[8px] fill-forest-900 font-bold opacity-0 group-hover/point:opacity-100 transition-opacity"
                                    >
                                        {Math.round(p.percentage)}%
                                    </text>
                                </g>
                            ))}

                            {/* X-axis labels */}
                            {points.map((p, i) => {
                                // Show every label
                                return (
                                    <text
                                        key={i}
                                        x={p.x}
                                        y={viewBoxHeight}
                                        textAnchor="middle"
                                        className="text-[8px] fill-sage-400 font-bold uppercase"
                                    >
                                        {p.dayLabel}
                                    </text>
                                );
                            })}
                        </svg>
                    </div>
                )}
            </div>
        </div>
    );
}
