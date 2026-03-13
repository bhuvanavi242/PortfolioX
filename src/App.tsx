/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  ExternalLink, 
  Zap, 
  Cpu, 
  Code, 
  Award, 
  BookOpen, 
  Briefcase, 
  ChevronRight,
  Github,
  Terminal,
  BrainCircuit,
  Car
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SectionHeader = ({ title, icon: Icon }: { title: string; icon: any }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="p-2 bg-emerald-600/10 rounded-lg">
      <Icon className="w-6 h-6 text-emerald-600" />
    </div>
    <h2 className="text-2xl font-bold tracking-tight text-zinc-900">{title}</h2>
    <div className="flex-1 h-[1px] bg-zinc-200 ml-4"></div>
  </div>
);

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string; key?: React.Key }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`bg-white border border-zinc-200 rounded-2xl p-6 hover:border-emerald-600/30 transition-all duration-300 shadow-sm ${className}`}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [isContactOpen, setIsContactOpen] = useState(false);

  const skills = {
    languages: ["Python", "C"],
    genAI: ["Prompt Engineering using LLMs"],
    aiTools: ["Gemini", "OpenAI", "n8n", "APIs"],
    platforms: ["Google AI Studio"]
  };

  const projects = [
    {
      id: 1,
      title: "AI-Assisted Self-Healing Smart Grid",
      date: "02/2026",
      description: "Developed an AI-assisted smart grid application using multi-agent reinforcement learning to support automated fault detection and service restoration.",
      features: [
        "Cyber-attack detection integration",
        "Weather-based analysis for grid stability",
        "Focus on sustainable energy management"
      ],
      icon: BrainCircuit,
      tags: ["AI", "Smart Grid", "RL"]
    },
    {
      id: 2,
      title: "Condition-based Maintenance Scheduling App",
      date: "01/2026",
      description: "AI-assisted application to analyze equipment condition and predict maintenance requirements with vision inspection and chatbot support.",
      features: [
        "Vision inspection concepts",
        "Engineer-support chatbot",
        "Reduced downtime planning"
      ],
      icon: Terminal,
      tags: ["Predictive Maintenance", "Computer Vision", "Chatbot"]
    },
    {
      id: 3,
      title: "EV System Design & Development",
      date: "02/2025",
      description: "Hands-on training focused on electric vehicle assembly, battery systems, and drivetrain components (EV Saksham).",
      features: [
        "EV architecture & component integration",
        "Battery system diagnostics",
        "Manufacturing workflow study"
      ],
      icon: Car,
      tags: ["EV", "Automotive", "Design"]
    }
  ];

  const contactOptions = [
    { name: 'Mail', icon: Mail, href: 'mailto:bhuvanavi242@gmail.com', color: 'text-blue-500' },
    { name: 'GitHub', icon: Github, href: 'https://github.com', color: 'text-zinc-900' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/in/m-bhuvana-vibhavari', color: 'text-blue-700' },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-600 selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-emerald-600 font-mono font-bold text-xl">BV.</span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#profile" className="hover:text-emerald-600 transition-colors">Profile</a>
            <a href="#experience" className="hover:text-emerald-600 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-emerald-600 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-emerald-600 transition-colors">Skills</a>
          </div>
          <button 
            onClick={() => setIsContactOpen(true)}
            className="px-4 py-2 bg-emerald-600 text-white rounded-full text-sm font-bold hover:bg-emerald-500 transition-colors shadow-sm"
          >
            Contact Me
          </button>
        </div>
      </nav>

      {/* Contact Modal */}
      <AnimatePresence>
        {isContactOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsContactOpen(false)}
              className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-3xl p-8 shadow-2xl border border-zinc-100"
            >
              <h3 className="text-xl font-bold text-zinc-900 mb-6">Get in touch</h3>
              <div className="grid gap-4">
                {contactOptions.map((option) => (
                  <a 
                    key={option.name}
                    href={option.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl hover:bg-zinc-100 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 bg-white rounded-lg shadow-sm ${option.color}`}>
                        <option.icon className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-zinc-900">{option.name}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                  </a>
                ))}
              </div>
              <button 
                onClick={() => setIsContactOpen(false)}
                className="mt-8 w-full py-3 text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 mb-6 tracking-tight">
              M. Bhuvana <span className="text-emerald-600">Vibhavari</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-600 max-w-2xl mb-8 leading-relaxed">
              Electrical and Electronics Engineering student specializing in <span className="text-zinc-900 font-medium">AI-driven power systems</span> and <span className="text-zinc-900 font-medium">smart grid analysis</span>.
            </p>
            
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2 text-zinc-500">
                <Mail className="w-4 h-4 text-emerald-600" />
                <span>bhuvanavi242@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-500">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Hyderabad, India</span>
              </div>
              <a 
                href="https://linkedin.com/in/m-bhuvana-vibhavari" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-zinc-500 hover:text-emerald-600 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-emerald-600" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 space-y-32 pb-32">
        
        {/* Profile Section */}
        <section id="profile">
          <SectionHeader title="Profile" icon={Cpu} />
          <Card>
            <p className="text-lg leading-relaxed text-zinc-600">
              Electrical and Electronics Engineering student with hands-on experience in power systems, AI-driven grid analysis, and industrial exposure at BHEL. Skilled in Python, machine learning, and electrical system design, with projects focused on smart grids, predictive maintenance, and EV systems.
            </p>
          </Card>
        </section>

        {/* Experience & Education */}
        <div className="grid md:grid-cols-2 gap-12">
          <section id="experience">
            <SectionHeader title="Experience" icon={Briefcase} />
            <div className="space-y-6">
              <Card className="relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 font-mono text-xs text-emerald-600">06/2025</div>
                <h3 className="text-xl font-bold text-zinc-900 mb-1">Internship at BHEL</h3>
                <p className="text-emerald-600 text-sm mb-4 font-medium">Turbo-Generator Manufacturing Sector</p>
                <ul className="space-y-2 text-sm text-zinc-600">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    Studied stator and rotor design of large turbo generators.
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    Observed insulation, winding, and rotor balancing processes.
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    Gained exposure to power plant generator assembly workflows.
                  </li>
                </ul>
              </Card>
              <Card className="relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 font-mono text-xs text-emerald-600">01/2026</div>
                <h3 className="text-xl font-bold text-zinc-900 mb-1">Virtual Job Simulation</h3>
                <p className="text-emerald-600 text-sm font-medium">GE Aerospace (Forage)</p>
                <p className="text-sm text-zinc-600 mt-2">Electrical Engineering Virtual Job Simulation</p>
              </Card>
            </div>
          </section>

          <section id="education">
            <SectionHeader title="Education" icon={BookOpen} />
            <Card className="relative h-full">
              <div className="absolute top-0 right-0 p-4 font-mono text-xs text-emerald-600">2023 – 2027</div>
              <h3 className="text-xl font-bold text-zinc-900 mb-1">B.E. in Electrical and Electronics</h3>
              <p className="text-emerald-600 text-sm mb-2 font-medium">Chaitanya Bharathi Institute of Technology</p>
              <div className="flex items-center gap-2 mb-6">
                <span className="text-zinc-500 text-xs">Gandipet</span>
              </div>
              <h4 className="text-sm font-bold text-zinc-900 mb-3 uppercase tracking-wider">Relevant Coursework</h4>
              <div className="flex flex-wrap gap-2">
                {["Power Systems", "Electrical Machines", "Control Systems", "Power Electronics"].map(course => (
                  <span key={course} className="px-3 py-1 bg-zinc-100 border border-zinc-200 rounded-full text-xs text-zinc-600">
                    {course}
                  </span>
                ))}
              </div>
            </Card>
          </section>
        </div>

        {/* Projects */}
        <section id="projects">
          <SectionHeader title="Featured Projects" icon={Zap} />
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <project.icon className="w-8 h-8 text-emerald-600" />
                  <span className="text-xs font-mono text-emerald-600/60">{project.date}</span>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 mb-3">{project.title}</h3>
                <p className="text-sm text-zinc-600 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <div className="space-y-2 mb-6">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-zinc-500">
                      <div className="w-1 h-1 bg-emerald-600 rounded-full mt-1.5 shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-100">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-emerald-600/80">
                      #{tag}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Skills & Tools */}
        <section id="skills">
          <SectionHeader title="Skills & Technologies" icon={Code} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Languages</h4>
              <ul className="space-y-2">
                {skills.languages.map(s => <li key={s} className="text-zinc-900 font-medium">{s}</li>)}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">GenAI</h4>
              <ul className="space-y-2">
                {skills.genAI.map(s => <li key={s} className="text-zinc-900 font-medium">{s}</li>)}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">AI Tools</h4>
              <ul className="space-y-2">
                {skills.aiTools.map(s => <li key={s} className="text-zinc-900 font-medium">{s}</li>)}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Platforms</h4>
              <ul className="space-y-2">
                {skills.platforms.map(s => <li key={s} className="text-zinc-900 font-medium">{s}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Certificates & Achievements */}
        <div className="grid md:grid-cols-2 gap-12">
          <section>
            <SectionHeader title="Certificates" icon={Award} />
            <div className="space-y-4">
              <Card className="flex items-center gap-4">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <BrainCircuit className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">Prompt Engineering for Everyone</h4>
                  <p className="text-xs text-zinc-500">IBM Skills Network (via Cognitive Class)</p>
                </div>
              </Card>
              <Card className="flex items-center gap-4">
                <div className="p-3 bg-orange-500/10 rounded-xl">
                  <Cpu className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">AI & Machine Learning Foundations</h4>
                  <p className="text-xs text-zinc-500">Microsoft Learn (Azure AI / Foundry)</p>
                </div>
              </Card>
            </div>
          </section>

          <section>
            <SectionHeader title="Achievements" icon={Zap} />
            <div className="space-y-4">
              <Card className="border-emerald-600/20 bg-emerald-600/5">
                <div className="flex items-center gap-3 mb-2">
                  <Award className="w-5 h-5 text-emerald-600" />
                  <h4 className="font-bold text-zinc-900">1st Place at Powerthon</h4>
                </div>
                <p className="text-sm text-zinc-600">
                  Smart Powerthon 2026 at Anurag University. Showcased innovation in power systems.
                </p>
                <div className="mt-3 flex gap-2">
                  <span className="text-[10px] text-emerald-600/60 font-mono">#Hackathon</span>
                  <span className="text-[10px] text-emerald-600/60 font-mono">#SmartGrid</span>
                </div>
              </Card>
              <Card>
                <div className="flex items-center gap-3 mb-2">
                  <Car className="w-5 h-5 text-emerald-600" />
                  <h4 className="font-bold text-zinc-900">Winner of EV Making Competition</h4>
                </div>
                <p className="text-sm text-zinc-600">
                  Served as Design Team Head for the competition.
                </p>
              </Card>
            </div>
          </section>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-12 px-6 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-zinc-500">
            © 2026 M. Bhuvana Vibhavari. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="mailto:bhuvanavi242@gmail.com" className="text-zinc-400 hover:text-emerald-600 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/in/m-bhuvana-vibhavari" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-emerald-600 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
