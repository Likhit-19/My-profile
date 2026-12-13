import React, { useEffect, useState } from 'react';
import {
  Sun,
  Moon,
  Github,
  Linkedin,
  Mail,
  Code2,
  Container,
  ExternalLink,
  Terminal,
  GraduationCap,
  Send,
  CheckCircle2,
  AlertCircle,
  MapPin,
} from 'lucide-react';
import { PROFILE, SKILLS, PROJECTS, EDUCATION } from './data/portfolioData';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', text: 'Sending message...' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setStatus({ type: 'success', text: data.message });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const socialLinks = [
    { name: 'GitHub', href: PROFILE.links.github, icon: Github },
    { name: 'Docker Hub', href: PROFILE.links.dockerhub, icon: Container },
    { name: 'LinkedIn', href: PROFILE.links.linkedin, icon: Linkedin },
    { name: 'LeetCode', href: PROFILE.links.leetcode, icon: Code2 },
    { name: 'Email', href: PROFILE.links.email, icon: Mail },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-50/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-mono font-bold text-lg tracking-tight">
            <Terminal className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>likhit.dev</span>
          </a>

          <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#skills" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Skills</a>
            <a href="#projects" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Projects</a>
            <a href="#education" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Education</a>
            <a href="#contact" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">Contact</a>
          </nav>

          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-24">
        {/* Hero Section */}
        <section className="pt-6 sm:pt-12 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
            <MapPin className="w-3.5 h-3.5" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              {PROFILE.name}
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-emerald-600 dark:text-emerald-400">
              {PROFILE.headline}
            </p>
          </div>

          <p className="max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            {PROFILE.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400 transition shadow-xs"
              >
                <Icon className="w-4 h-4" />
                <span>{name}</span>
              </a>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="space-y-6 scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight">Technical Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILLS.map((group) => (
              <div
                key={group.category}
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 space-y-4"
              >
                <h3 className="font-semibold text-sm uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="space-y-6 scroll-mt-24">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Featured Projects</h2>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <span>All Repositories</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-emerald-500/40 transition"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-lg leading-snug">{project.title}</h3>
                    <div className="flex items-center gap-2 shrink-0">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Live Link`}
                          className="text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs font-mono rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="space-y-6 scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight">Education</h2>
          <div className="space-y-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <h3 className="font-bold text-base sm:text-lg">{edu.degree}</h3>
                  </div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    {edu.details}
                  </p>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 self-start sm:self-center shrink-0">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight">Get In Touch</h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Have an opportunity, project idea, or question? Send a message directly to my MongoDB inbox.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="max-w-2xl p-6 sm:p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider mb-1.5 text-slate-600 dark:text-slate-400">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider mb-1.5 text-slate-600 dark:text-slate-400">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-1.5 text-slate-600 dark:text-slate-400">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Internship / Full-time / Collaboration"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-1.5 text-slate-600 dark:text-slate-400">
                Message *
              </label>
              <textarea
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            {status.type !== 'idle' && (
              <div
                className={`flex items-center gap-2 text-sm p-3 rounded-lg ${
                  status.type === 'success'
                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                    : status.type === 'error'
                    ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {status.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                {status.type === 'error' && <AlertCircle className="w-4 h-4 shrink-0" />}
                <span>{status.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'loading'}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{status.type === 'loading' ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Built with MongoDB, Express, React, Node.js & Docker.</p>
      </footer>
    </div>
  );
}
