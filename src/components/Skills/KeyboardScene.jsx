"use client";
import React from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const Dither = dynamic(() => import("../UI/Dither"), { ssr: false });

const TECH_ROWS = [
    [
        { name: "Python", icon: "python" },
        { name: "JavaScript", icon: "javascript" },
        { name: "TypeScript", icon: "typescript" },
        { name: "C", icon: "c" },
        { name: "C++", icon: "cplusplus" },
        { name: "Kotlin", icon: "kotlin" },
        { name: "HTML", icon: "html5" },
        { name: "CSS", icon: "css3" },
        { name: "Bash", icon: "gnubash" },
        { name: "React", icon: "react" },
        { name: "Next.js", icon: "nextdotjs" },
        { name: "Bootstrap", icon: "bootstrap" }
    ],
    [
        { name: "Node.js", icon: "nodedotjs" },
        { name: "Django", icon: "django" },
        { name: "Flask", icon: "flask" },
        { name: "FastAPI", icon: "fastapi" },
        { name: "TensorFlow", icon: "tensorflow" },
        { name: "PyTorch", icon: "pytorch" },
        { name: "Scikit-learn", icon: "scikitlearn" },
        { name: "OpenCV", icon: "opencv" },
        { name: "NumPy", icon: "numpy" },
        { name: "Tailwind", icon: "tailwindcss" }
    ],
    [
        { name: "Pandas", icon: "pandas" },
        { name: "MySQL", icon: "mysql" },
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "MongoDB", icon: "mongodb" },
        { name: "Firebase", icon: "firebase" },
        { name: "Redis", icon: "redis" },
        { name: "Docker", icon: "docker" },
        { name: "Azure", icon: "microsoftazure" }
    ],
    [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "Linux", icon: "linux" },
        { name: "AWS", icon: "amazonwebservices" },
        { name: "VS Code", icon: "visualstudiocode" },
        { name: "Vercel", icon: "vercel" }
    ],
    [
        { name: "Jupyter", icon: "jupyter" },
        { name: "Figma", icon: "figma" },
        { name: "Postman", icon: "postman" },
        { name: "Photoshop", icon: "adobephotoshop" }
    ],
    [
        { name: "Hugging Face", icon: "huggingface" },
        { name: "MS Office", icon: "microsoft365" }
    ]
];

// Official simpleicons CDN — every icon is available here
const iconUrl = (slug) => `https://cdn.simpleicons.org/${slug}`;

// Icon with a letter-badge fallback if the SVG fails to load
function SkillIcon({ slug, name }) {
    const [failed, setFailed] = React.useState(false);
    const initials = name.slice(0, 2).toUpperCase();

    if (failed) {
        return (
            <div className="relative z-10 w-5 h-5 md:w-6 md:h-6 mb-1 md:mb-1.5 flex items-center justify-center rounded-md bg-white/10 border border-white/20">
                <span style={{ fontSize: "8px", fontWeight: 700, color: "rgba(255,255,255,0.7)", lineHeight: 1 }}>
                    {initials}
                </span>
            </div>
        );
    }

    return (
        <img
            src={iconUrl(slug)}
            alt={name}
            className="relative z-10 w-5 h-5 md:w-6 md:h-6 mb-1 md:mb-1.5 opacity-80 group-hover:opacity-100 brightness-0 invert group-hover:brightness-100 group-hover:invert-0 transition-all duration-500 object-contain pointer-events-none drop-shadow-md"
            onError={() => setFailed(true)}
        />
    );
}

export function KeyboardScene() {
    return (
        <section className="relative w-full min-h-screen bg-[#050d18] flex flex-col items-center justify-center overflow-hidden py-10 font-syne">

            {/* Dither Dynamic WebGL Background */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-80 overflow-hidden">
                <Dither
                    waveColor={[0.5, 0.55, 0.97]} // Arctic Frost Indigo (#818cf8) mapped to RGB range
                    disableAnimation={false}
                    enableMouseInteraction={false}
                    mouseRadius={1}
                    colorNum={6}
                    pixelSize={2}
                    waveAmplitude={0.2}
                    waveFrequency={4.5}
                    waveSpeed={0.03}
                />
            </div>

            {/* Outline Web Background lines */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/[0.04] to-transparent pointer-events-none" />

            {/* Huge Heading Text - Now positioned securely above the cards in the document flow */}
            <div className="relative w-full flex justify-center text-center select-none pointer-events-none z-10 pt-10 md:pt-4 mb-6 md:mb-10 px-4">
                <h1 className="text-[8vw] md:text-[100px] lg:text-[120px] leading-tight font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#5eead4] via-[#38bdf8] to-[#818cf8] opacity-90 tracking-[0.1em] uppercase font-orbitron drop-shadow-[0_0_20px_rgba(56,189,248,0.3)] whitespace-nowrap">
                    Tech Stack
                </h1>
            </div>

            {/* Singular Unified Honeycomb Grid Container - Reverted back to the inverted pyramid */}
            <div className="relative z-20 flex flex-col items-center justify-center px-0 md:px-4 w-full pb-10">

                {/* --- DESKTOP VIEW: Inverted Pyramid --- */}
                <div className="hidden md:flex flex-col gap-2.5 w-full items-center">
                    {TECH_ROWS.map((row, rowIndex) => (
                        <div key={rowIndex} className="flex flex-row justify-center gap-2.5 w-fit">
                            {row.map((skill, skillIndex) => (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: (rowIndex * 0.1) + (skillIndex * 0.05),
                                        duration: 0.4
                                    }}
                                    className="flex flex-col items-center justify-center w-[70px] h-[85px] bg-transparent rounded-[1rem] border border-transparent hover:border-[#5eead4]/40 hover:bg-[#0c1e30]/80 transition-all duration-300 group hover:shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:-translate-y-1 cursor-default relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#5eead4]/0 via-[#38bdf8]/0 to-[#818cf8]/0 group-hover:from-[#5eead4]/10 group-hover:to-[#818cf8]/20 transition-all duration-300 z-0" />

                                    <SkillIcon slug={skill.icon} name={skill.name} />

                                    <span className="relative z-10 text-[10px] font-semibold tracking-wider text-gray-300 group-hover:text-white transition-colors text-center w-full px-0.5 truncate drop-shadow-md leading-tight">
                                        {skill.name}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* --- MOBILE VIEW: Staggered Honeycomb Grid (Option A) --- */}
                <div className="flex md:hidden flex-col gap-2 w-full items-center mt-2">
                    {(() => {
                        const allSkills = TECH_ROWS.flat();
                        const mobileRows = [];
                        let i = 0;
                        let isFive = true;
                        
                        // Chunk skills into rows of 5 and 4 alternating
                        while (i < allSkills.length) {
                            const rowSize = isFive ? 5 : 4;
                            mobileRows.push(allSkills.slice(i, i + rowSize));
                            i += rowSize;
                            isFive = !isFive;
                        }

                        return mobileRows.map((row, rowIndex) => (
                            <div key={rowIndex} className="flex flex-row justify-center gap-2 w-full">
                                {row.map((skill, skillIndex) => (
                                    <motion.div
                                        key={skill.name}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            delay: (rowIndex * 0.05) + (skillIndex * 0.05),
                                            duration: 0.3
                                        }}
                                        className="flex flex-col items-center justify-center w-[50px] sm:w-[60px] h-[60px] sm:h-[70px] bg-transparent rounded-xl border border-transparent hover:border-[#5eead4]/40 hover:bg-[#0c1e30]/80 transition-all duration-300 group relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#5eead4]/0 via-[#38bdf8]/0 to-[#818cf8]/0 group-hover:from-[#5eead4]/10 group-hover:to-[#818cf8]/20 transition-all duration-300 z-0" />

                                        <SkillIcon slug={skill.icon} name={skill.name} />

                                        <span className="relative z-10 text-[7.5px] sm:text-[9px] font-semibold tracking-wider text-gray-300 group-hover:text-white transition-colors text-center w-full px-0.5 truncate drop-shadow-md leading-tight">
                                            {skill.name}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        ));
                    })()}
                </div>

            </div>
        </section>
    );
}
