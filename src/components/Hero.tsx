import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import heroImg from '../assets/hero-img.jpg';
import heroAwardImg from '../assets/hero-img-award.jpg';

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"
    >
      <div className="absolute inset-0 flex items-center justify-between px-8 opacity-15 pointer-events-none">
        {/* <img src={heroImg} alt="" className="max-h-[70vh] object-contain rounded-lg" /> */}
        {/* <img src={heroAwardImg} alt="" className="max-h-[70vh] object-contain rounded-lg" /> */}
      </div>

      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Vrishali Joshi
          </h1>
          <p className="text-xl md:text-2xl text-blue-200 mb-8">
            Senior Software Engineer | 12 Years of Excellence
          </p>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Crafting innovative digital solutions with expertise in full-stack development,
            delivering high-quality software that drives business success.
          </p>

          <div className="flex items-center justify-center gap-6 mb-12">
            <a
              href="https://github.com/vrishali26"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all hover:scale-110"
            >
              <Github className="text-white" size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/vrishalijoshi/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all hover:scale-110"
            >
              <Linkedin className="text-white" size={24} />
            </a>
            <a
              href="mailto:vrishali.joshi26@gmail.com"
              className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all hover:scale-110"
            >
              <Mail className="text-white" size={24} />
            </a>
          </div>

          <button
            onClick={scrollToAbout}
            className="animate-bounce inline-flex items-center gap-2 text-white hover:text-blue-300 transition-colors"
          >
            <span>Explore My Work</span>
            <ArrowDown size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
