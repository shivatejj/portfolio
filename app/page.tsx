"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import Image from "next/image";

// Animation variant for section fade-ins
const sectionVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15 },
  }),
};

// Skills
const skillIcons = [
  {
    name: "ReactJS",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "NodeJS",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Firebase",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  },
  {
    name: "MongoDB",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "HTML",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "GitHub",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  {
    name: "Python Basics",
    iconUrl:
      "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Supabase",
    iconUrl: "/supabase.jpg",
  },
  {
    name: "Hostinger",
    iconUrl: "/hostinger.png",
  },
];

// Live + Other Projects
const liveProjects = [
  {
    title: "PDF-Play",
    desc: "PDF automation tool — merge, convert, split, compress & more.",
    link: "https://pdfplay.in",
  },
  {
    title: "YOI Media Attendance Portal",
    desc: "Attendance dashboard with logs, HR admin & analytics.",
    link: "https://attendance.yoimedia.fun",
  },
];

const otherProjects = [
  {
    title: "YOI Media Payslip Generator",
    desc: "Payroll automation tool with salary config & exportable payslips.",
    link: "https://github.com/Yoi-Media/PaySlip-Generator-New.git",
  },
  {
    title: "Gamified Anti-Doping Education (SIH 2024)",
    desc: "Sports learning platform with quizzes, badges & levels.",
    link: "https://github.com/shivatejj/SIH-2024-anti-doping.git",
  },
  {
    title: "Automated Question Generation",
    desc: "Generate questions from text using NLP transformer models.",
    link: "https://github.com/shivatejj/Automated-Question-Generation.git",
  },
  {
    title: "Automated Distractors Generation",
    desc: "Generate MCQ distractors using ML similarity scoring.",
    link: "https://github.com/shivatejj/Automated-Distractors-Generation.git",
  },
  {
    title: "Plant Species Identification",
    desc: "Leaf-image classification model using ML pipeline.",
    link: null,
  },
];

export default function Home() {
  const [skillsCloud, setSkillsCloud] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-slate-50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* HEADER */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-16"
        >
          <div className="space-y-4 max-w-xl">
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
              <span className="bg-gradient-to-r from-blue-300 to-cyan-400 bg-clip-text text-transparent">
                Shiva Tejj
              </span>
            </h1>
            <p className="text-sm md:text-base text-slate-300">
              AI-Assisted Full-Stack Developer • React • Next.js • Node •
              MongoDB • Firebase • Supabase
            </p>
            <p className="text-sm md:text-base text-slate-300/85">
              I build dashboards, portals, automation systems, and AI-powered
              applications with scalable and production-ready deployment.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="px-4 py-2 rounded-md bg-gradient-to-r from-blue-600 to-cyan-600 text-sm shadow hover:shadow-xl transition hover:scale-105"
              >
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                download
                className="px-4 py-2 rounded-md border border-blue-400/60 text-sm hover:bg-blue-500/10 transition"
              >
                Get My Resume
              </a>
            </div>
          </div>

          {/* Profile */}
          <Tilt
            glareEnable
            glareMaxOpacity={0.23}
            tiltMaxAngleX={12}
            tiltMaxAngleY={12}
            className="w-full max-w-xs mx-auto"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl border border-slate-700 p-1 shadow-[0_0_28px_rgba(0,150,255,0.45)]"
            >
              <div className="rounded-2xl bg-slate-950/70 p-3">
                <div className="relative w-full aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src="/profile.jpg"
                    alt="Shiva Tejj"
                    fill
                    className="object-cover hover:scale-105 transition duration-500"
                    sizes="260px"
                  />
                </div>
              </div>
            </motion.div>
          </Tilt>
        </motion.header>

        {/* ABOUT */}
        <motion.section
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold mb-4">About Me</h2>
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 backdrop-blur">
            <p className="text-slate-200 leading-relaxed">
              I am a detail-oriented Full-Stack Developer with experience in
              building production-ready web applications. I work across the
              entire stack — UI development, REST APIs, authentication, database
              structures and hosting/deployment. I have built systems such as
              attendance tracking portals, payroll management software, PDF
              utilities, and academic/industry platforms. My priority is to
              build applications that are fast, stable and intuitive for users.
            </p>
          </div>
        </motion.section>

        {/* SKILLS */}
        <motion.section
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">Skills</h2>
            <button
              onClick={() => setSkillsCloud((prev) => !prev)}
              className="px-3 py-1.5 text-xs md:text-sm rounded-full border border-slate-700 bg-slate-900/70 hover:bg-slate-800/80 transition"
            >
              {skillsCloud ? "Show Grid View" : "Activate Skill Cloud"}
            </button>
          </div>

          {/* Grid */}
          {!skillsCloud && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {skillIcons.map((skill) => (
                <motion.div
                  key={skill.name}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 shadow flex flex-col items-center gap-2"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center">
                    <img
                      src={skill.iconUrl}
                      alt={skill.name}
                      className="w-9 h-9"
                    />
                  </div>
                  <p className="text-xs font-medium text-slate-200 text-center">
                    {skill.name}
                  </p>
                </motion.div>
              ))}
            </div>
          )}

          {/* Floating skill cloud */}
          {skillsCloud && (
            <div className="relative h-72 rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden backdrop-blur">
              {skillIcons.map((skill, index) => {
                const angle = (index / skillIcons.length) * Math.PI * 2;
                const x = 50 + Math.cos(angle) * 32;
                const y = 50 + Math.sin(angle) * 28;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -9, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "mirror",
                      delay: index * 0.12,
                    }}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1"
                  >
                    <div className="w-14 h-14 rounded-xl bg-slate-950 border border-blue-300 shadow-[0_0_24px_rgba(0,145,255,0.4)] flex items-center justify-center overflow-hidden">
                      <img
                        src={skill.iconUrl}
                        alt={skill.name}
                        className="w-10 h-10"
                      />
                    </div>
                    <p className="text-[10px] text-slate-300 font-medium">
                      {skill.name}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.section>

        {/* INTERNSHIP DEPLOYMENTS */}
        <motion.section
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={2}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold mb-4">
            Internship Deployments
          </h2>

          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 120, damping: 12 }}
            className="rounded-2xl bg-slate-900/60 border border-blue-400/35 p-6 backdrop-blur shadow-[0_0_35px_rgba(0,150,255,0.35)]"
          >
            <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
              Full Stack Developer Intern – YOI Media LLP
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Duration: Sep 25, 2025 – Nov 30, 2025
            </p>

            <p className="text-slate-200 leading-relaxed mt-4">
              Successfully deployed 2 production-level web applications during
              internship, working on build optimization, hosting setup, live
              issue resolution and deployment monitoring. Contributed to the
              complete production release pipeline used by real employees.
            </p>

            {/* Tech used */}
            <div className="flex flex-wrap gap-2 mt-4">
              {[
                "ReactJS",
                "Next.js",
                "NodeJS",
                "MongoDB",
                "Supabase",
                "Hostinger",
                "Firebase",
              ].map((tech, i) => (
                <span
                  key={i}
                  className="text-[10px] px-2 py-1 rounded-full bg-blue-500/10 border border-blue-300/30 text-blue-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* LIVE DEPLOYED PROJECTS */}
        <motion.section
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={3}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold mb-4">
            Live Deployed Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {liveProjects.map((p, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.06, rotateX: 4, rotateY: -4 }}
                onClick={() => window.open(p.link, "_blank")}
                className="rounded-2xl border border-blue-400/40 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-[0_0_35px_rgba(0,110,255,0.45)] hover:shadow-[0_0_65px_rgba(20,150,255,0.7)] cursor-pointer transition backdrop-blur"
              >
                <h3 className="font-semibold text-lg bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                  {p.title}
                </h3>
                <p className="mt-3 text-slate-200">{p.desc}</p>
                <p className="text-[11px] text-blue-300 mt-3 underline">
                  Tap to View →
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* OTHER PROJECTS */}
        <motion.section
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={4}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold mb-4">Other Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {otherProjects.map((p, index) => {
              const clickable = !!p.link;
              return (
                <motion.div
                  key={index}
                  whileHover={
                    clickable ? { scale: 1.05, rotateX: 4, rotateY: -4 } : {}
                  }
                  onClick={() => clickable && window.open(p.link!, "_blank")}
                  className={`rounded-2xl border bg-gradient-to-br from-slate-900 to-slate-950 p-6 backdrop-blur transition shadow ${
                    clickable
                      ? "border-blue-300/35 hover:shadow-[0_0_55px_rgba(0,150,255,0.45)] cursor-pointer"
                      : "border-slate-700 opacity-60 cursor-not-allowed"
                  }`}
                >
                  <h3 className="font-semibold text-lg bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-slate-200">{p.desc}</p>
                  {clickable && (
                    <p className="text-[11px] text-blue-300 mt-3 underline">
                      Tap to View →
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* CONTACT */}
        <motion.section
          id="contact"
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={5}
          className="mb-16"
        >
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 backdrop-blur">
            <p className="text-slate-200">
              Email:{" "}
              <a
                href="mailto:shivatejjcheedalla@gmail.com"
                className="text-blue-300 underline"
              >
                shivatejjcheedalla@gmail.com
              </a>
            </p>
            <p className="text-slate-200 mt-2">
              GitHub:{" "}
              <a
                href="https://github.com/shivatejj"
                target="_blank"
                className="text-blue-300 underline"
              >
                github.com/shivatejj
              </a>
            </p>
            <p className="text-slate-200 mt-2">
              LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/shiva-tejj-cheedalla-096915258/"
                target="_blank"
                className="text-blue-300 underline"
              >
                linkedin.com/in/shiva-tejj-cheedalla-096915258/
              </a>
            </p>
          </div>
        </motion.section>

        {/* FOOTER */}
        <footer className="text-center text-xs text-slate-500 mt-10 pb-4">
          © {new Date().getFullYear()} Shiva Tejj • Portfolio built with Next.js
        </footer>
      </div>
    </main>
  );
}
