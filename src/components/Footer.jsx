import {
  FaInstagram,
  FaFacebook,
  FaTelegram,
  FaTiktok,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 mt-32 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight text-white uppercase tracking-[0.1em]">
              Blogger Awards
            </h2>
            <p className="text-sm text-white/40 leading-relaxed font-light">
              Celebrating Armenia's most inspiring bloggers, creators and
              influencers across multiple categories.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold text-white/80 uppercase tracking-[0.2em] mb-6">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-white/50 font-light">
              <li><a href="#" className="hover:text-white transition-colors duration-300">Home</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300">Categories</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300">Nominees</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300">Results</a></li>
            </ul>
          </div>

          {/* Categories (Սիրունացված 2 սյունակով) */}
          <div className="lg:col-span-1">
            <h3 className="text-xs font-semibold text-white/80 uppercase tracking-[0.2em] mb-6">
              Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs text-white/40 font-light">
              <li className="hover:text-white/80 transition-colors cursor-default">Beauty Blog</li>
              <li className="hover:text-white/80 transition-colors cursor-default">Expert Blog</li>
              <li className="hover:text-white/80 transition-colors cursor-default">Family Blog</li>
              <li className="hover:text-white/80 transition-colors cursor-default">Fashion Blog</li>
              <li className="hover:text-white/80 transition-colors cursor-default">Food Blog</li>
              <li className="hover:text-white/80 transition-colors cursor-default">Fun Blog</li>
              <li className="hover:text-white/80 transition-colors cursor-default">Health Blog</li>
              <li className="hover:text-white/80 transition-colors cursor-default">Lifestyle Blog</li>
              <li className="hover:text-white/80 transition-colors cursor-default font-normal">Masters of the Mic</li>
              <li className="hover:text-white/80 transition-colors cursor-default">Mommy Blog</li>
              <li className="hover:text-white/80 transition-colors cursor-default">Psychology Blog</li>
              <li className="hover:text-white/80 transition-colors cursor-default">Travel Blog</li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h3 className="text-xs font-semibold text-white/80 uppercase tracking-[0.2em] mb-6">
              Contact
            </h3>
            <div className="space-y-2 text-sm text-white/50 font-mono tracking-wide">
              <p className="hover:text-white transition-colors"><a href="mailto:mkheyanagency@gmail.com">mkheyanagency@gmail.com</a></p>
              <p>+374 77 430 886</p>
              <p>+374 99 430 886</p>
            </div>

            {/* Social Icons (Մաքուր Monochrome) */}
            <div className="flex gap-5 mt-6 text-xl text-white/40">
              <a href="#" className="hover:text-white transition-colors duration-300">
                <FaInstagram />
              </a>
              <a href="#" className="hover:text-white transition-colors duration-300">
                <FaFacebook />
              </a>
              <a href="#" className="hover:text-white transition-colors duration-300">
                <FaTelegram />
              </a>
              {/* Քանի որ import էիր արել, ավելացրեցի նաև TikTok-ը */}
              <a href="#" className="hover:text-white transition-colors duration-300">
                <FaTiktok />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/30 tracking-wide">
          <p>© 2026 Blogger Awards. All rights reserved.</p>

          <p className="mt-4 md:mt-0 font-light">
            Designed & Developed by{" "}
            <span className="text-shine font-medium tracking-wider ml-1">
              Mkheyan Agency
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}