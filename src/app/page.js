"use client";
import dynamic from 'next/dynamic';

const HeroScene = dynamic(() => import('@/components/Hero/HeroScene').then(mod => mod.HeroScene), { ssr: false });
const AboutScene = dynamic(() => import('@/components/About/AboutScene').then(mod => mod.AboutScene), { ssr: false });
const KeyboardScene = dynamic(() => import('@/components/Skills/KeyboardScene').then(mod => mod.KeyboardScene), { ssr: false });
const ProjectsSection = dynamic(() => import('@/components/Projects/ProjectsSection').then(mod => mod.ProjectsSection), { ssr: false });
const HoloTimeline = dynamic(() => import('@/components/Experience/HoloTimeline').then(mod => mod.HoloTimeline), { ssr: false });
const ContactScene = dynamic(() => import('@/components/Contact/ContactScene').then(mod => mod.ContactScene), { ssr: false });

const LazySection = dynamic(() => import('@/components/UI/LazySection'), { ssr: false });

export default function Home() {
  return (
    <main className="relative w-full h-full bg-[var(--color-deep-black)] text-white">
      {/* 
        Sequential Rendering to avoid WebGL context loss. 
        Each section will hold its own Canvas if required, or share a global one. 
        Since the prompt specifies distinct scenes, we'll try to compartmentalize.
      */}

      {/* Scene 01: Hero Scene */}
      <section className="relative w-full h-screen">
        <HeroScene />
      </section>

      {/* Scene 02: About Scene */}
      <section className="relative w-full min-h-screen">
        <AboutScene />
      </section>

      {/* Scene 03: Skills Keyboard Scene */}
      <section className="relative w-full min-h-screen">
        <LazySection>
          <KeyboardScene />
        </LazySection>
      </section>

      {/* Scene 04: Projects Grid Section (Horizontal Scroll) */}
      <section className="relative w-full">
        <ProjectsSection />
      </section>

      {/* Scene 05: Contact Scene */}
      <section className="relative w-full min-h-screen">
        <LazySection>
          <ContactScene />
        </LazySection>
      </section>

    </main>
  );
}
