"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    id: 1,
    title: "Haptic Glove & Flight Simulator",
    category: "Electrical & Software",
    preview: "A Bluetooth pressure-sensing glove that provides real-time controls for a physics-based flight simulator.",
    description:
      "A wearable hardware-software system that translates analog finger-pressure readings from a custom PCB glove into normalized wireless flight controls over Bluetooth.\n\nThe companion flight simulator models thrust, drag, gravity, mass, and air density alongside automated safety systems for controlled landing, stall recovery, and return-to-origin. Subsequent hardware revisions miniaturized the glove PCB for comfort, while software updates introduced a first-person cockpit view.",
    skills: [
      "ESP32",
      "PCB Design",
      "Circuit Design",
      "Analog Signal Processing",
      "Sensors",
      "Bluetooth",
      "Embedded C++",
      "Signal Linearization",
      "JavaScript",
      "HTML/CSS",
      "3D Graphics",
      "Physics Simulation",
      "Kinematics",
      "UI/UX Design",
      "Real-Time Systems",
    ],
    images: ["/hapticGlove1.jpeg", "/flightSimulator1.png", "/hapticGlove2.jpeg", "/flightSimulator2.png", "/hapticGlove3.png", "/hapticGlove4.png", "/flightSimulator3.png", "/flightSimulator4.png", "/flightSimulator5.png"],
  },
  {
    id: 7,
    title: "UniBot - Self-Balancing Robot",
    category: "Electrical & Software",
    preview: "A custom power distribution & real-time control board for a single-wheeled, self-balancing robot.",
    description:
      "A custom 4-layer power distribution and flight-style control PCB engineered to stabilize a one-wheeled self-balancing robot. The board manages 48V battery power conditioning and protection for three ODrive motor controllers while stepping down regulated 3.3V logic rails.\n\nAn STM32H723 microcontroller processes dual SPI IMU data for closed-loop stabilization, communicating with the motor drives over a galvanically isolated CAN bus and receiving remote commands via an integrated ESP32 BLE interface.",
    skills: [
      "STM32H7",
      "ESP32",
      "C",
      "CAN Bus",
      "Power Electronics",
      "PCB Design",
      "KiCad",
      "Control Systems",
      "IMUs",
      "Robotics",
    ],
    images: ["/UniBotAssembly.png", "/UniBotSchematic.png", "/UniBotPCBFront.png", "/UniBotPCBBack.png", "/UniBotWires.png"],
  },
  {
    id: 8,
    title: "Solon Wireless Sensor",
    category: "Electrical & Software",
    preview: "An autonomous, solar-powered LoRa environmental sensor node optimized with on-device reinforcement learning.",
    description:
      "A self-powered wireless IoT environmental sensor built on a custom 4-layer PCB combining an STM32L432KC MCU, TI BQ25570 MPPT solar energy harvester, SHT40 sensor, and SX1262 sub-GHz LoRa transceiver.\n\nUltra-low quiescent power domains manage LiPo/supercapacitor energy storage, while bare-metal C firmware runs deep-sleep scheduling and an on-device tabular Q-learning policy—trained on empirical solar and link-budget models—to minimize energy consumption and optimize Age of Information (AoI).",
    skills: [
      "STM32L4",
      "C",
      "LoRa",
      "Energy Harvesting",
      "PCB Design",
      "KiCad",
      "Embedded Systems",
      "Reinforcement Learning",
      "Low-Power Design",
    ],
    images: ["/SolonSchematic.png", "/SolonPCBFront.png", "/SolonPCBBack.png", "/SolonWires.png"],
  },
  {
    id: 3,
    title: "Magic Wand",
    category: "Electrical & Software",
    preview: "An IMU-equipped wand which uses sensor fusion to recognize motion gestures and trigger interactive outputs.",
    description:
      "A compact, battery-powered embedded motion controller housed in a custom Onshape-designed enclosure. An onboard IMU and microcontroller track 3D movement using Kalman filtering and quaternion-based sensor fusion.\n\nIsolating linear acceleration from gravitational orientation enables reliable gesture classification and low-latency. The wand also includes LoRa transmission for remote actuation and IR signaling for local device control.",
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
    images: [
      "/magicWand1.jpeg",
      "/magicWand2.png",
      "/magicWand3.PNG",
      "/magicWand4.png",
      "/MagicWandPCBFront.png",
      "/MagicWandPCBBack.png",
      "/MagicWandSchematic.png",
      "/MagicWandWires.png",
    ],
  },
  {
    id: 4,
    title: "Sea Glider",
    category: "Electrical & Software",
    preview: "An autonomous marine system combining fault-tolerant power switching, embedded actuation, and telemetry.",
    description:
      "Developed with the University of Victoria Environmental Engineering Club (UVEEC), this autonomous underwater glider integrates fault-tolerant power switching to maintain uninterrupted operation during long-duration missions.\n\nEmbedded STM32 firmware coordinates buoyancy and attitude actuation, supported by antenna propagation simulations tailored for reliable surface telemetry in marine environments.",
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
    preview: "A GPU-accelerated local assistant that delivers interactive AI without relying on an internet connection.",
    description:
      "An offline-capable AI assistant focused on compacting and accelerating a capable GPT-style model to run on an ordinary computer's GPU. Quantized models run locally via CUDA, while a custom frontend streams real-time responses and triggers dynamic UI states from model outputs.\n\nDesigned with modular hardware profiling to match model footprint and inference speed to available local GPU resources.",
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
    preview: "An interactive simulation framework exploring how 3D states evolve across higher-dimensional axes.",
    description:
      "*Work in Progress*\nA visualization and mathematical modeling engine that projects 3D spatial states across additional axes such as time and parameterized state spaces, illustrating continuity and transformations across complex spatiotemporal systems.",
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
  {
    id: 9,
    title: "Pedal",
    category: "Electrical & Software",
    preview: "A custom pedal electronics project documented through its schematic, PCB layouts, wiring, and assembled implementation.",
    description:
      "A custom pedal electronics project integrating a purpose-built PCB, wiring, and control hardware. The design is documented through its circuit schematic, front- and back-side PCB layouts, and wiring implementation.",
    skills: ["PCB Design", "Circuit Design", "Schematic Capture", "Embedded Electronics", "Wiring"],
    images: ["/PedalSchematic.png", "/PedalPCBFront.png", "/PedalPCBBack.png", "/PedalWires.png"],
  },
];

const visibleProjects = [7, 8, 1, 3, 9, 5, 4]
  .map((id) => projects.find((project) => project.id === id))
  .filter((project) => project !== undefined);

type Project = {
  id: number;
  title: string;
  category: string;
  preview: string;
  description: string;
  skills: string[];
  images: string[];
};

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group relative flex min-h-64 flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-800/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
    >
      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
          <h3 className="text-lg font-semibold text-zinc-950 transition-colors group-hover:text-emerald-800">
            {project.title}
          </h3>
        </div>
        <p className="line-clamp-3 text-sm leading-6 text-zinc-600">
          {project.preview}
        </p>

        {/* Skills */}
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700"
            >
              {skill}
            </span>
          ))}
          {project.skills.length > 4 && (
            <span className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-500">
              +{project.skills.length - 4}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

function ProjectModal({ project, onClose, projects, currentIndex, onNavigateProject }: { project: Project; onClose: () => void; projects: Project[]; currentIndex: number; onNavigateProject: (index: number) => void }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const allImages = project.images || [];
  const placeholderCount = Math.max(0, 4 - allImages.length);
  const displayImages = [...allImages, ...Array(placeholderCount).fill(null)];
  const validImages = displayImages.filter((img): img is string => img !== null);
  
  // Determine how many images to show in the grid
  const imageCount = allImages.length;
  const showCount = Math.min(imageCount, 4);
  const gridImages = allImages.slice(0, showCount);

  const goToPrevProject = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
    onNavigateProject(prevIndex);
  };

  const goToNextProject = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const nextIndex = (currentIndex + 1) % projects.length;
    onNavigateProject(nextIndex);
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
          ) : showCount === 3 ? (
            <div className="grid grid-cols-3 gap-2 p-2 w-full aspect-[16/7]">
              {gridImages.map((img, index) => (
                <div
                  key={index}
                  onClick={() => openLightbox(index)}
                  className="relative overflow-hidden rounded-lg bg-zinc-100 cursor-pointer hover:opacity-90"
                >
                  <Image
                    src={img}
                    alt={`${project.title} ${index + 1}`}
                    fill
                    className="object-contain"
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

  return (
      <div className="min-h-screen relative overflow-x-hidden bg-[#f2f5f4] text-zinc-900">

      {/* Hero Section */}
      <section className="px-6 pt-16 pb-12 lg:px-8 lg:pt-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-emerald-800">
            Engineering portfolio
          </p>
          <h1 className="font-[family-name:var(--font-lato)] text-4xl font-bold text-zinc-950 sm:text-5xl lg:text-5xl">
            Scott Garneau
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl">
            Electrical and Software Engineering Projects
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 pb-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-end justify-between border-b border-zinc-300 pb-4">
            <h2 className="text-2xl font-semibold text-zinc-950">
              Projects
            </h2>
            <span className="text-sm text-zinc-500">
              {visibleProjects.length} projects
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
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
      <footer className="border-t border-zinc-300 px-6 py-7 lg:px-8">
        <div className="mx-auto max-w-7xl text-sm text-zinc-500">
          <p>© 2026 Scott. All rights reserved.</p>
        </div>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          projects={visibleProjects}
          currentIndex={visibleProjects.findIndex(p => p.id === selectedProject.id)}
          onNavigateProject={(index) => setSelectedProject(visibleProjects[index])}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
