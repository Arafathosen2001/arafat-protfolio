import { portfolioData } from "@/data/portfolioData";
import { Mail, Heart, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const { personal } = portfolioData;

  // স্যুথ স্ক্রোল টু টপ (উপরে ওঠার জন্য)
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="relative border-t border-slate-800/80 bg-[#080c14] text-slate-400 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* টপ সেকশন: কল টু অ্যাকশন ও লিঙ্কস */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/60">
          
          {/* কলাম ১: ব্র্যান্ডিং ও বায়ো (6 cols) */}
          <div className="md:col-span-6 space-y-4">
            <a href="#" className="text-2xl font-extrabold text-white flex items-center gap-1.5">
              <span className="text-blue-500">&lt;</span>
              <span>Arafat</span>
              <span className="text-blue-500">/&gt;</span>
            </a>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Full Stack Developer specializing in MERN stack, Next.js, and TypeScript. Ready to bring your next big idea to life.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-700 transition-all"
              >
                <FaGithub className="w-5 h-5" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 hover:text-blue-300 hover:bg-slate-800 hover:border-slate-700 transition-all"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                aria-label="Email"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 hover:text-emerald-300 hover:bg-slate-800 hover:border-slate-700 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* কলাম ২: কুইক লিংকস (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-blue-400 transition-colors">About Me</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-blue-400 transition-colors">Skills & Tools</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-blue-400 transition-colors">Featured Projects</a>
              </li>
              <li>
                <a href={personal.resume} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">Resume</a>
              </li>
            </ul>
          </div>

          {/* কলাম ৩: কন্ট্যাক্ট বক্স (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase">Let's Talk</h3>
            <p className="text-xs text-slate-400">Have a project in mind or looking for a developer to join your team?</p>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg transition-all shadow-md shadow-blue-500/10"
            >
              <Mail className="w-4 h-4" /> Say Hello 👋
            </a>
          </div>

        </div>

        {/* বটম সেকশন: কপিরাইট ও ব্যাক টু টপ */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="flex items-center gap-1 text-slate-500">
            © {new Date().getFullYear()} Md. Arafat Hosen. Built with Next.js & Tailwind CSS.
          </p>
          
          <a
            href="#"
            className="flex items-center gap-2 text-slate-400 hover:text-white bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg transition-all"
          >
            Back to Top <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}