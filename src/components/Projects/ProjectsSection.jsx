"use client";
import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, ExternalLink, Cpu, ShieldCheck, Zap, BarChart3, ChevronRight } from 'lucide-react';
import dynamic from 'next/dynamic';

const LiquidChrome = dynamic(() => import('../UI/LiquidChrome'), { ssr: false });

const projects = [
    {
        id: "01",
        title: "ISR LIMS",
        category: "Laboratory System",
        desc: "LIMS for environmental labs digitizing the entire sample lifecycle from reception to multilevel managerial approval.",
        features: [
            "Role-Based Access (RBAC)",
            "End-to-End Sample Tracking",
            "Result Entry & QC Approval",
            "Immutable Audit Trails"
        ],
        tools: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "JWT"],
        color: "#7b2fff",
        icon: ShieldCheck
    },
    {
        id: "02",
        title: "GREEN COMMUNITY",
        category: "Sustainability Platform",
        desc: "A full-stack platform empowering users to track environmental impact and calculate carbon footprints with AI-driven insights.",
        features: [
            "Carbon Footprint Calculator",
            "AI Eco-Coach (Gemini)",
            "Eco-Conscious Community Hub",
            "Sustainability Dashboard"
        ],
        tools: ["Next.js 14", "MongoDB", "Express", "Speakeasy", "Docker"],
        color: "#00ff88",
        icon: Zap
    },
    {
        id: "03",
        title: "MIRA TEXTILE ERP",
        category: "Enterprise Solution",
        desc: "Specialized inventory and order management system designed for fabric retail, digitizing complex SKU and distribution workflows.",
        features: [
            "Fabric-Specific SKU Tracking",
            "Integrated CRM & Payments",
            "Automated Order Processing",
            "Real-time Stock Alerts"
        ],
        tools: ["React", "Spring Boot", "Postgres", "Prisma", "CI/CD"],
        color: "#00d4ff",
        icon: BarChart3
    }
];

// Helper to convert HEX to RGB array [r, g, b] between 0 and 1
const hexToRgbArray = (hex) => {
    let r = 0, g = 0, b = 0;
    if (hex.length === 4) {
        r = parseInt(hex[1] + hex[1], 16) / 255;
        g = parseInt(hex[2] + hex[2], 16) / 255;
        b = parseInt(hex[3] + hex[3], 16) / 255;
    } else if (hex.length === 7) {
        r = parseInt(hex.substring(1, 3), 16) / 255;
        g = parseInt(hex.substring(3, 5), 16) / 255;
        b = parseInt(hex.substring(5, 7), 16) / 255;
    }
    return [r, g, b];
};

export function ProjectsSection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <section ref={containerRef} id="work" className="relative bg-[#050d18] mt-[-1px]">
            
            {/* Header Sticky Container */}
            <div className="sticky top-0 h-[10vh] md:h-[15vh] w-full flex items-center px-8 md:px-16 z-30 pointer-events-none bg-[#050d18]">
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="font-syne flex items-center justify-between w-full"
                >
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tighter drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                        Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/90 to-white/40">Works</span>
                    </h2>
                    <div className="hidden md:flex text-white/40 text-sm tracking-widest uppercase font-bold animate-pulse">
                        Scroll to explore
                    </div>
                </motion.div>
            </div>

            <div className="relative w-full mt-[5vh]">
                {projects.map((project, i) => {
                    const targetScale = 1 - ( (projects.length - i) * 0.04 );
                    return (
                        <ProjectCard 
                            key={project.id} 
                            project={project} 
                            index={i} 
                            total={projects.length}
                            progress={scrollYProgress}
                            range={[i * (1 / projects.length), 1]}
                            targetScale={targetScale}
                        />
                    );
                })}
            </div>

            <div className="w-full flex justify-center py-32 relative z-20">
                <Link href="/archive">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="group flex items-center gap-4 px-8 py-5 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-white/30 transition-all backdrop-blur-md shadow-2xl cursor-pointer"
                    >
                        <span className="font-syne text-sm tracking-widest text-white uppercase font-bold">View All Projects</span>
                        <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                            <ChevronRight className="w-5 h-5" />
                        </div>
                    </motion.div>
                </Link>
            </div>
            
        </section>
    );
}

function ProjectCard({ project, index, total, progress, range, targetScale }) {
    const scale = useTransform(progress, range, [1, targetScale]);
    // Increase a black overlay opacity to simulate dimming without making the card transparent
    const overlayOpacity = useTransform(progress, range, [0, 0.7]);
    // Adding a subtle 3D tilt
    const rotateX = useTransform(progress, range, [0, 5]);
    
    // Convert base color for LiquidChrome
    const liquidBaseColor = hexToRgbArray(project.color);
    // Darken it slightly for the liquid effect to keep it moody
    const moodyLiquidColor = liquidBaseColor.map(c => c * 0.6);

    return (
        <div className="h-[90vh] md:h-[85vh] w-full flex items-start justify-center sticky top-[5vh] md:top-[15vh] px-4 md:px-16 overflow-hidden perspective-[1000px] z-10">
            <motion.div 
                style={{ scale, rotateX, top: `calc(${index * 2}vh)` }}
                className="w-full max-w-[90rem] h-[85vh] md:h-[80vh] relative rounded-[2rem] md:rounded-[3rem] overflow-hidden flex flex-col md:flex-row border border-white/10 bg-[#050d18] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] transform-origin-top"
            >
                {/* Dimming Overlay to fake opacity without transparency */}
                <motion.div 
                    style={{ opacity: overlayOpacity }} 
                    className="absolute inset-0 bg-black z-50 pointer-events-none" 
                />

                {/* Background Blur base */}
                <div className="absolute inset-0 z-0" />
                
                {/* Subtle gradient glow matching project color */}
                <div 
                    className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-screen"
                    style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}, transparent 60%)` }}
                />

                {/* Left Side - Visual Liquid Chrome WebGL */}
                <div className="w-full md:w-1/2 h-[35%] md:h-full relative z-10 p-3 md:p-8 flex-shrink-0">
                    <div className="w-full h-full relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border border-white/10 group bg-black">
                        
                        {/* Liquid Chrome Component */}
                        <div className="absolute inset-0 opacity-90 group-hover:opacity-100 transition-opacity duration-700">
                            <LiquidChrome
                                baseColor={moodyLiquidColor}
                                speed={0.4}
                                amplitude={0.5}
                                frequencyX={2.0}
                                frequencyY={2.0}
                                interactive={true}
                                className="absolute inset-0 z-0"
                            />
                        </div>
                        
                        {/* Inner Glass Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />
                        
                        <div className="absolute bottom-4 md:bottom-12 left-4 md:left-12 z-20">
                            <span className="text-6xl md:text-[10rem] font-syne font-bold text-white/90 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] tracking-tighter mix-blend-overlay">
                                {project.id}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Right Side - Project Info */}
                <div className="w-full md:w-1/2 h-[65%] md:h-full relative z-10 flex flex-col justify-start md:justify-center p-5 md:p-10 lg:p-12 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    
                    <div className="flex items-center gap-3 mb-3 md:mb-4 pt-2 md:pt-0 shrink-0">
                        <span 
                            className="text-[9px] md:text-xs font-mono tracking-[0.2em] uppercase px-3 md:px-4 py-1.5 rounded-full border bg-white/5 backdrop-blur-md font-bold shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                            style={{ color: project.color, borderColor: `${project.color}55` }}
                        >
                            {project.category}
                        </span>
                    </div>
                    
                    <h3 className="text-3xl md:text-5xl lg:text-6xl font-syne font-bold mb-3 md:mb-4 tracking-tight text-white drop-shadow-2xl leading-[1.1] shrink-0">
                        {project.title}
                    </h3>

                    <p className="text-white/60 font-syne text-xs md:text-base lg:text-lg mb-5 md:mb-6 leading-relaxed font-light max-w-xl shrink-0">
                        {project.desc}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8 mb-6 w-full max-w-xl shrink-0">
                        <div>
                            <h4 className="flex items-center gap-2 text-white/50 font-syne text-[9px] md:text-[10px] tracking-widest mb-3 md:mb-4 uppercase font-bold">
                                <Zap className="w-3 h-3" /> Key Features
                            </h4>
                            <ul className="space-y-2 md:space-y-3">
                                {project.features.map(feat => (
                                    <li key={feat} className="text-[11px] md:text-sm font-syne text-white/80 flex items-start gap-2">
                                        <span className="opacity-80" style={{ color: project.color }}>•</span> {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="flex items-center gap-2 text-white/50 font-syne text-[9px] md:text-[10px] tracking-widest mb-3 md:mb-4 uppercase font-bold">
                                <Cpu className="w-3 h-3" /> Tech Stack
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {project.tools.map(tool => (
                                    <span key={tool} className="text-[9px] md:text-xs font-mono text-white/70 border border-white/10 bg-white/5 px-2 md:px-3 py-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-default shadow-inner">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3 md:gap-6 mt-auto border-t border-white/10 pt-5 md:pt-6 pb-4 md:pb-0 shrink-0">
                        <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-white text-black font-syne text-[10px] md:text-xs tracking-widest uppercase font-bold rounded-xl hover:bg-gray-200 transition-colors group">
                            Live Demo <ExternalLink className="w-3 h-3 md:w-4 md:h-4 group-hover:rotate-45 transition-transform" />
                        </button>
                        <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-4 border border-white/20 bg-transparent text-white font-syne text-[10px] md:text-xs tracking-widest uppercase font-bold rounded-xl hover:bg-white/10 transition-colors group">
                            Source <Github className="w-3 h-3 md:w-4 md:h-4" />
                        </button>
                    </div>

                </div>
            </motion.div>
        </div>
    );
}

export default ProjectsSection;
