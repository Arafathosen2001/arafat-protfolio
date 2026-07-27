import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { portfolioData } from "@/data/portfolioData";
import { Mail, ExternalLink, Code2, MapPin, Briefcase, FileDown, CheckCircle2 } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Home() {
  const { personal, skills, projects } = portfolioData;

  return (
    <div className="min-h-screen text-slate-200">
      {/* Navigation */}
      <Navbar resumeUrl={personal.resume} />
      {/* Hero Section */}
      <section className="pt-36 pb-20 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-semibold text-blue-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {personal.location}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              Hi, I'm <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">{personal.name}</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-400 font-medium max-w-2xl leading-relaxed">
              {personal.title}
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
              <a
                href={`mailto:${personal.email}`}
                className="bg-white text-slate-900 font-bold px-6 py-3 rounded-xl hover:bg-slate-200 transition-all flex items-center gap-2"
              >
                <Mail className="w-5 h-5" /> Get In Touch
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card text-white font-semibold px-6 py-3 rounded-xl hover:bg-slate-800 transition-all flex items-center gap-2"
              >
                <FaGithub className="w-5 h-5" /> GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card text-blue-400 font-semibold px-6 py-3 rounded-xl hover:bg-slate-800 transition-all flex items-center gap-2"
              >
                <FaLinkedin className="w-5 h-5" /> LinkedIn
              </a>
            </div>
          </div>
          <div className="w-64 h-64 sm:w-80 sm:h-80 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
            <div className="glass-card w-full h-full rounded-3xl p-6 flex flex-col justify-center items-center text-center relative border border-slate-700">
              <div className="w-20 h-20 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400 mb-4 border border-blue-500/30">
                <Code2 className="w-10 h-10" />
              </div>
              <span className="text-xl font-bold text-white mb-1">Full Stack</span>
              <span className="text-sm text-slate-400">Next.js • Node.js • TypeScript</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-6 max-w-6xl mx-auto">
        <div className="glass-card rounded-3xl p-8 sm:p-10 border border-slate-800">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <span className="p-2 bg-blue-500/10 text-blue-400 rounded-xl"><Code2 className="w-6 h-6" /></span> About Me
          </h2>
          <p className="text-slate-300 leading-relaxed text-base sm:text-lg mb-6">
            {personal.about}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
            {personal.highlights.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-slate-300 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-blue-400">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Location</div>
                <div className="text-sm font-semibold text-white">Bangladesh</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-purple-400">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Focus</div>
                <div className="text-sm font-semibold text-white">Full Stack & AI</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">Status</div>
                <div className="text-sm font-semibold text-emerald-400">Available for Hire</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold text-white mb-8">Tech <span className="text-blue-500">Stack</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-4 text-blue-400">Frontend</h3>
            <div className="flex flex-wrap gap-2">
              {skills.frontend.map((s, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-500/10 text-blue-300 border border-blue-500/20">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-4 text-purple-400">Backend</h3>
            <div className="flex flex-wrap gap-2">
              {skills.backend.map((s, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-4 text-emerald-400">Tools & DevOps</h3>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((s, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      {/* Projects Section */}
      <section id="projects" className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold text-white mb-2">
          Featured <span className="text-blue-500">Projects</span>
        </h2>
        <p className="text-slate-400 mb-8">Selected real-world applications and repositories</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className="glass-card rounded-2xl border border-slate-800 flex flex-col justify-between overflow-hidden hover:border-slate-700 transition-all group"
            >
              {/* 📸 প্রজেক্ট ইমেজ সেকশন */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0b0f19] via-transparent to-transparent opacity-80" />
              </div>

              {/* 📝 প্রজেক্ট কনটেন্ট */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                      {p.subtitle}
                    </span>
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      <FaGithub className="w-5 h-5" />
                    </a>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {p.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {p.tech.map((t, idx) => (
                      <span key={idx} className="px-2 py-1 rounded bg-slate-800 text-slate-300 text-xs font-mono">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 items-center justify-between">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      View Repository <ExternalLink className="w-4 h-4" />
                    </a>
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      View Live <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* contact */}
      <section id="contact" className="py-16 border-t border-slate-800 glass-card mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-white">Let's Connect & Work Together 🚀</h2>
          <p className="text-slate-400 max-w-md mx-auto">Available for Full-Time Remote positions, Freelance projects, and Collaborations.</p>
          <div className="flex justify-center gap-4 pt-2">
            <a
              href={`mailto:${personal.email}`}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-blue-500/30 transition-all"
            >
              Send Email
            </a>
          </div>
        </div>
      </section>
       {/* Footer */}
       <Footer></Footer>
    </div>
  );
}
