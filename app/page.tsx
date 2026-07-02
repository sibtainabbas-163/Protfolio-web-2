'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Brain, Code2, Compass, Droplets, Github, Sparkles, Instagram, Mail, Menu, MoveRight, MonitorSmartphone, Orbit, PanelsTopLeft, Server, ShieldCheck, Smartphone, Star, Wand2, Workflow } from 'lucide-react';
import { useEffect, useState } from 'react';

const skills = [
  { title: 'Frontend', description: 'Immersive interfaces with motion, performance, and clarity.', icon: Code2 },
  { title: 'UI/UX', description: 'Product thinking shaped into elegant, high-converting journeys.', icon: Compass },
  { title: 'AI Systems', description: 'Designing intelligent product experiences with thoughtful UX.', icon: Brain },
  { title: 'Motion', description: 'Fluid transitions and cinematic interactions at every layer.', icon: Sparkles },
  { title: 'Backend', description: 'Reliable systems with thoughtful architecture and scale.', icon: Server },
  { title: 'Mobile', description: 'Polished experiences tailored for handheld interaction.', icon: Smartphone },
];

const projects = [
  {
    title: 'Lumen AI Studio',
    category: 'AI Experience',
    description: 'A futuristic studio for collaborative AI product design and rapid prototyping.',
    tags: ['Next.js', 'Framer Motion', 'AI'],
    accent: 'from-violet-500/50 to-fuchsia-400/20',
  },
  {
    title: 'Nova Finance',
    category: 'Fintech',
    description: 'An elegant, high-trust platform blending clarity, delight, and confidence.',
    tags: ['React', 'Design Systems', 'Motion'],
    accent: 'from-purple-500/50 to-indigo-400/20',
  },
  {
    title: 'Aether Health',
    category: 'Product Design',
    description: 'A calm, intelligent healthcare dashboard with premium interaction design.',
    tags: ['TypeScript', 'Figma', 'Accessibility'],
    accent: 'from-fuchsia-500/50 to-violet-400/20',
  },
];

const stats = [
  { value: '8+', label: 'years crafting product experiences' },
  { value: '42', label: 'award-worthy launches shipped' },
  { value: '14', label: 'global brands elevated' },
];

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-transparent text-white">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.24),_transparent_30%),radial-gradient(circle_at_80%_0%,_rgba(192,132,252,0.16),_transparent_18%)]" />
        <div className="absolute left-[-10%] top-24 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute right-[-5%] top-40 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:72px_72px]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.35em] text-white/90">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-violet-200 shadow-[0_0_40px_rgba(168,85,247,0.24)]">
              <Orbit size={18} />
            </div>
            Aurelia
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative text-sm font-medium transition ${activeSection === item.id ? 'text-white' : 'text-white/60 hover:text-white'}`}
              >
                {item.label}
                {activeSection === item.id && <span className="absolute left-0 top-full mt-2 h-0.5 w-full rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400" />}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden rounded-full border border-violet-400/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 shadow-[0_0_40px_rgba(168,85,247,0.15)] transition hover:-translate-y-0.5 hover:bg-white/15 sm:inline-flex">
              Let&apos;s Talk
            </a>
            <button className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/80 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              <Menu size={18} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-white/10 bg-black/70 px-4 py-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a key={item.id} href={`#${item.id}`} className="text-sm text-white/70" onClick={() => setMenuOpen(false)}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section id="home" className="relative mx-auto flex max-w-7xl flex-col px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }} animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-white/10 px-4 py-2 text-sm text-violet-100 shadow-[0_0_40px_rgba(168,85,247,0.14)]">
              <Wand2 size={16} className="text-violet-300" />
              Senior Designer • Developer • Creative Technologist
            </div>
            <h1 className="max-w-4xl font-display text-5xl font-bold leading-[0.9] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
              Crafting digital experiences that feel inevitable.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300 sm:text-xl">
              I design and build premium digital products with cinematic motion, thoughtful systems, and a sharp eye for detail.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_60px_rgba(168,85,247,0.28)] transition hover:-translate-y-0.5">
                View Projects <MoveRight size={16} />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white/90 backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/15">
                Let&apos;s Talk <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
              {['GitHub', 'LinkedIn', 'Dribbble', 'Behance'].map((item) => (
                <a key={item} href="#" className="rounded-full border border-white/10 bg-white/5 px-3 py-2 transition hover:border-violet-400/50 hover:text-white">
                  {item}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }} animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-[32px] border border-white/10 bg-white/10 p-4 shadow-[0_25px_120px_rgba(168,85,247,0.18)] backdrop-blur-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-fuchsia-500/10" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.22),_transparent_30%),linear-gradient(135deg,rgba(124,58,237,0.32),rgba(0,0,0,0.8))] p-6">
                <div className="absolute -left-8 top-10 h-36 w-36 rounded-full bg-violet-500/30 blur-3xl" />
                <div className="absolute bottom-0 right-0 h-44 w-44 rounded-full bg-fuchsia-400/20 blur-3xl" />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between text-sm text-zinc-300">
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1">Available for select projects</span>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-emerald-300">Online</span>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-black/40 p-5 backdrop-blur-xl">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/20 text-violet-200">
                        <PanelsTopLeft size={20} />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">Current focus</p>
                        <p className="font-semibold text-white">Design systems & intelligent interfaces</p>
                      </div>
                    </div>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {['Visual Systems', 'Motion Design', 'Frontend Engineering', 'AI Product UX'].map((item) => (
                        <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-zinc-300">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-white/10 bg-white/5 px-6 py-5 backdrop-blur-xl">
          <div className="flex items-center gap-3 text-sm text-zinc-400">
            <ShieldCheck size={18} className="text-violet-300" />
            Trusted by founders shaping the next wave of products.
          </div>
          <div className="flex flex-wrap gap-2 text-sm text-zinc-300">
            {['Stripe', 'OpenAI', 'Vercel', 'Linear'].map((brand) => (
              <span key={brand} className="rounded-full border border-white/10 bg-black/30 px-3 py-1.5">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Featured Skills</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">Crafted at the intersection of design and engineering.</h2>
          </div>
          <p className="max-w-xl text-zinc-400">A multidisciplinary toolkit built for premium product experiences, from strategy to launch.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.article
                key={skill.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0, rotate: -1 + (index % 2) * 2 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={prefersReducedMotion ? {} : { y: -6, scale: 1.01, rotate: -1 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-[24px] border border-white/10 bg-white/10 p-7 backdrop-blur-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-violet-200">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-white">{skill.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{skill.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Selected Projects</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">A few recent launches designed to impress.</h2>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-200 transition hover:text-white">
            See what I can build <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.article initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }} whileInView={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/10 p-4 backdrop-blur-2xl">
            <div className={`absolute inset-0 bg-gradient-to-br ${projects[0].accent}`} />
            <div className="relative h-full overflow-hidden rounded-[26px] border border-white/10 bg-black/40 p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-zinc-300">{projects[0].category}</span>
                <span className="text-sm text-violet-200">Featured</span>
              </div>
              <h3 className="mt-8 font-display text-3xl font-semibold text-white">{projects[0].title}</h3>
              <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">{projects[0].description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {projects[0].tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-zinc-300">{tag}</span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15">View Project <ArrowUpRight size={16} /></a>
                <a href="#" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm font-semibold text-zinc-300 transition hover:text-white">GitHub</a>
              </div>
            </div>
          </motion.article>
          <div className="grid gap-6">
            {projects.slice(1).map((project, index) => (
              <motion.article key={project.title} initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }} whileInView={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/10 p-4 backdrop-blur-2xl">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
                <div className="relative rounded-[22px] border border-white/10 bg-black/40 p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-zinc-300">{project.category}</span>
                    <span className="text-sm text-violet-200">Case Study</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-zinc-300">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-white/10 bg-white/8 p-8 shadow-[0_20px_80px_rgba(168,85,247,0.12)] backdrop-blur-2xl sm:p-10 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-violet-300">About</p>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">I create products that feel effortless, future-forward, and deeply human.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">Over the past eight years, I’ve helped ambitious teams launch high-end digital experiences across AI, fintech, health, and creative tools.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-[24px] border border-white/10 bg-black/30 p-5">
                  <p className="font-display text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[36px] border border-violet-400/20 bg-gradient-to-br from-violet-500/15 via-white/5 to-fuchsia-500/10 p-8 shadow-[0_20px_90px_rgba(168,85,247,0.22)] backdrop-blur-2xl sm:p-10 lg:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(192,132,252,0.24),_transparent_30%)]" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.35em] text-violet-300">Let&apos;s build something extraordinary</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">Ready to create a portfolio, product, or experience that stands apart?</h2>
              <p className="mt-4 text-lg leading-8 text-zinc-300">I’m available for select collaborations and high-impact product work.</p>
            </div>
            <a href="mailto:hello@aurelia.design" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_60px_rgba(168,85,247,0.28)] transition hover:-translate-y-0.5">
              Let&apos;s Work Together <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 px-4 py-8 text-sm text-zinc-500 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>© 2026 Aurelia Chen. Designed and developed with intention.</p>
        <div className="flex gap-4">
          <a href="#" className="transition hover:text-white">GitHub</a>
          <a href="#" className="transition hover:text-white">LinkedIn</a>
          <a href="#" className="transition hover:text-white">Email</a>
        </div>
      </footer>
    </main>
  );
}
