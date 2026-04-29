"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Sample project data - replace with your actual projects
const projects = [
  {
    id: 1,
    title: "Haptic Glove",
    category: "Electrical",
    description:
      "Designed and implemented a custom PCB-based haptic input system that converts pressure sensor readings into normalized real-time control signals. Sensor outputs were conditioned, linearized, and mapped to a 0–1 range before being transmitted via Bluetooth, enabling intuitive control of external systems such as robotics, simulators, and assistive devices.\n\nA second iteration of the glove (3rd photo) reduced the size of the PCB and improved the comfort and durability of the glove, while maintaining the same core functionality and performance.",
    skills: [
      "ESP32",
      "PCB Design",
      "Circuit Design",
      "Analog Signal Processing",
      "Sensors",
      "Bluetooth",
      "Embedded C++",
      "Signal Linearization",
    ],
    images: ["/hapticGlove1.jpeg", "/hapticGlove2.jpeg", "/hapticGlove3.png", "/hapticGlove4.png"],
  },
  {
    id: 2,
    title: "Flight Simulator",
    category: "Software",
    description:
      "Developed a physics-based flight simulator that uses real-time Bluetooth input from a custom haptic glove as control signals. Implemented a configurable Newtonian physics engine modeling thrust, drag, gravity, mass, and air density, with safety systems for controlled landing, crash prevention, and autonomous return-to-origin functionality.\n\nThe latest versionof the simulator (5th photo) features a 1st person cockpit view.",
    skills: [
      "JavaScript",
      "HTML/CSS",
      "3D Graphics",
      "Physics Simulation",
      "Kinematics",
      "UI/UX Design",
      "Real-Time Systems",
      "Bluetooth Integration",
    ],
    images: ["/flightSimulator1.png", "/flightSimulator2.png", "/flightSimulator3.png", "/flightSimulator4.png", "/flightSimulator5.png"],
  },
  {
    id: 3,
    title: "Magic Wand",
    category: "Electrical & Software",
    description:
      "Engineered a custom embedded system integrating an IMU, microcontroller, and power system on a compact PCB to detect and classify motion gestures. Applied sensor fusion using Kalman filtering and quaternion-based orientation tracking to isolate linear acceleration independent of orientation, enabling reliable gesture recognition and real-time interactive outputs such as LED control.\n\nAn outer casing was designed in OnShape.",
    skills: [
      "Arduino",
      "Embedded Systems",
      "PCB Design",
      "Gyroscopes & Accelerometers",
      "CAD Design",
      "Sensor Fusion",
      "Kalman Filter",
      "Quaternions",
      "Signal Processing",
      "C++",
      "Python",
    ],
    images: ["/magicWand1.jpeg", "/magicWand2.png", "/magicWand3.PNG", "/magicWand4.png"],
  },
  {
    id: 4,
    title: "Sea Glider",
    category: "Electrical & Software",
    description:
      "Work for the University of Victoria Environmental Engineering Club (UVEEC) \n\nContributed to the development of an autonomous marine system as part of UVEEC by designing a fault-tolerant power switching system for uninterrupted operation. Implemented embedded control for onboard actuation systems and conducted antenna propagation simulations to optimize telemetry communication in marine environments.",
    skills: [
      "RTOS",
      "MicroROS",
      "Embedded Systems",
      "Power Electronics",
      "Circuit Design",
      "STM32",
      "Control Systems",
      "Antenna Simulation",
      "Signal Propagation",
    ],
    images: ["/seaGlider1.png", "/seaGlider2.png", "/seaGlider3.png", "/seaGlider4.png"],
  },
  {
    id: 5,
    title: "Localized AI Assistant",
    category: "Software",
    description:
      "Built a fully local AI assistant by deploying optimized large language models on GPU hardware using CUDA acceleration. Developed a custom frontend interface for real-time interaction without internet dependency, including dynamic UI behavior triggered by model outputs and system states.\n\nFuture iterations would focus on optimizing the selection of models for each user's computer's GPU capabilities.",
    skills: [
      "Python",
      "CUDA",
      "Edge Computing",
      "LLMs",
      "AI Architecture",
      "GPU Acceleration",
      "Frontend Development",
      "System Optimization",
    ],
    images: ["/localAIAssistant1.png", "/localAIAssistant2.png", "/localAIAssistant3.png", "/localAIAssistant4.png"],
  },
  {
    id: 6,
    title: "5th Dimension Simulation",
    category: "Software",
    description:
      "*Work in Progress* \nDeveloping a simulation framework to visualize higher-dimensional systems by representing 3D states across additional axes such as time and alternate state spaces. Focuses on modeling continuity across dimensions and enabling intuitive exploration of complex spatiotemporal relationships through interactive visualization.",
    skills: [
      "Python",
      "Data Visualization",
      "Simulation Engineering",
      "Algorithm Design",
      "Mathematical Modeling",
      "Linear Algebra",
      "Spatiotemporal Systems",
    ],
    images: ["/5DSimulator1.png", "/5DSimulator2.png"],
  },
];

type Project = {
  id: number;
  title: string;
  category: string;
  description: string;
  skills: string[];
  images: string[];
};

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 text-left transition-all duration-300 hover:shadow-xl hover:shadow-zinc-200/50 dark:hover:shadow-zinc-800/50 hover:-translate-y-1"
    >
      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 mb-3">
          <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {project.title}
          </h3>
          <span className="rounded-full bg-zinc-200 dark:bg-zinc-800 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {project.category}
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400 whitespace-pre-line">
          {project.description}
        </p>

        {/* Skills */}
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {project.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-zinc-200 dark:bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300"
            >
              {skill}
            </span>
          ))}
          {project.skills.length > 4 && (
            <span className="rounded-full bg-zinc-200 dark:bg-zinc-800 px-2.5 py-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              +{project.skills.length - 4}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

function ProjectModal({ project, onClose, projects, currentIndex }: { project: Project; onClose: () => void; projects: Project[]; currentIndex: number }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const allImages = project.images || [];
  const placeholderCount = Math.max(0, 4 - allImages.length);
  const displayImages = [...allImages, ...Array(placeholderCount).fill(null)];
  const validImages = displayImages.filter((img): img is string => img !== null);
  
  // Determine how many images to show in the grid
  const imageCount = allImages.length;
  const showCount = imageCount >= 4 ? 4 : (imageCount >= 2 ? 2 : imageCount);
  const gridImages = allImages.slice(0, showCount);

  const goToPrevProject = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
    const event = new CustomEvent('navigateProject', { detail: prevIndex });
    window.dispatchEvent(event);
  };

  const goToNextProject = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const nextIndex = (currentIndex + 1) % projects.length;
    const event = new CustomEvent('navigateProject', { detail: nextIndex });
    window.dispatchEvent(event);
  };

  const handleProjectTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleProjectTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goToNextProject();
      } else {
        goToPrevProject();
      }
    }
    touchStartX.current = null;
  };

  const openLightbox = (index: number) => {
    if (displayImages[index]) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const goToPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const prevIndex = (lightboxIndex - 1 + allImages.length) % allImages.length;
    setLightboxIndex(prevIndex);
  };

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    const nextIndex = (lightboxIndex + 1) % allImages.length;
    setLightboxIndex(nextIndex);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swipe left - next
        const nextIndex = (lightboxIndex! + 1) % allImages.length;
        setLightboxIndex(nextIndex);
      } else {
        // Swipe right - prev
        const prevIndex = (lightboxIndex! - 1 + allImages.length) % allImages.length;
        setLightboxIndex(prevIndex);
      }
    }
    touchStartX.current = null;
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        const prevIndex = (lightboxIndex - 1 + allImages.length) % allImages.length;
        setLightboxIndex(prevIndex);
      } else if (e.key === 'ArrowRight') {
        const nextIndex = (lightboxIndex + 1) % allImages.length;
        setLightboxIndex(nextIndex);
      } else if (e.key === 'Escape') {
        setLightboxIndex(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, allImages.length]);

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
        onTouchStart={handleProjectTouchStart}
        onTouchEnd={handleProjectTouchEnd}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

        {/* Previous Project Button */}
        <button
          onClick={goToPrevProject}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 hidden md:flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Next Project Button */}
        <button
          onClick={goToNextProject}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 hidden md:flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Modal */}
        <div
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Image Grid */}
          {showCount === 1 ? (
            <div className="p-2 w-full aspect-video">
              <div
                onClick={() => openLightbox(0)}
                className="relative w-full h-full overflow-hidden rounded-lg bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-800 dark:to-zinc-900 cursor-pointer hover:opacity-90"
              >
                <Image
                  src={gridImages[0]}
                  alt={`${project.title} 1`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ) : showCount === 2 ? (
            <div className="grid grid-cols-2 gap-2 p-2 w-full aspect-video">
              {gridImages.map((img, index) => (
                <div
                  key={index}
                  onClick={() => openLightbox(index)}
                  className="relative overflow-hidden rounded-lg bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-800 dark:to-zinc-900 cursor-pointer hover:opacity-90"
                >
                  <Image
                    src={img}
                    alt={`${project.title} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 p-2 aspect-[16/9] w-full">
              {gridImages.map((img, index) => (
                <div
                  key={index}
                  onClick={() => openLightbox(index)}
                  className="relative overflow-hidden rounded-lg bg-gradient-to-br from-zinc-200 to-zinc-300 dark:from-zinc-800 dark:to-zinc-900 cursor-pointer hover:opacity-90"
                >
                  <Image
                    src={img}
                    alt={`${project.title} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Content */}
          <div className="p-8">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {project.title}
            </h2>

            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Description
              </h3>
              <p className="mt-2 text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Skills & Technologies
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-blue-100 dark:bg-blue-900/30 px-3 py-1.5 text-sm font-medium text-blue-700 dark:text-blue-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Lightbox */}
    {lightboxIndex !== null && allImages[lightboxIndex] && (
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95"
        onClick={closeLightbox}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Close button */}
        <button
          onClick={closeLightbox}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800/50 text-white hover:bg-zinc-700 transition-colors"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Previous button */}
        {allImages.length > 1 && (
          <button
            onClick={goToPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800/50 text-white hover:bg-zinc-700 transition-colors"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Image */}
        <div className="relative w-full h-full max-w-[90vw] max-h-[90vh] p-4" onClick={(e) => e.stopPropagation()}>
          <Image
            src={allImages[lightboxIndex]!}
            alt={`${project.title} ${lightboxIndex + 1}`}
            fill
            className="object-contain"
          />
        </div>

        {/* Next button */}
        {allImages.length > 1 && (
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800/50 text-white hover:bg-zinc-700 transition-colors"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* Counter */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm bg-black/50 px-3 py-1 rounded-full">
          {lightboxIndex + 1} / {allImages.length}
        </div>
      </div>
    )}
    </>
  );
}

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleNavigate = (e: CustomEvent) => {
      setSelectedProject(projects[e.detail]);
    };
    window.addEventListener('navigateProject', handleNavigate as EventListener);
    return () => window.removeEventListener('navigateProject', handleNavigate as EventListener);
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Background Image */}
      <div className="fixed inset-0 z-0 -z-10">
        <Image
          src="/background.jpeg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 overflow-hidden px-6 pt-24 pb-4 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-6xl font-bold tracking-tight text-black font-[family-name:var(--font-lato)] sm:text-7xl lg:text-8xl">
  Scott Garneau
</h1>
<p className="mt-8 text-3xl sm:text-4xl font-medium text-zinc-900">
  Electrical & Software Engineering Projects
</p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 pb-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-black">
              Projects
            </h2>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              {projects.length} projects
            </span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 px-6 py-8 lg:px-8">
        <div className="mx-auto max-w-7xl text-center text-sm text-zinc-500 dark:text-zinc-400">
          <p>© 2026 Scott. All rights reserved.</p>
        </div>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          projects={projects}
          currentIndex={projects.findIndex(p => p.id === selectedProject.id)}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
