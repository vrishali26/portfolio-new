import { ExternalLink, ShoppingBag, Building } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import kaarviImg from '../assets/kaarvi.png';
import bssbImg from '../assets/bssb.png';

export function Projects() {
  const { ref, isInView } = useInView();

  const projects = [
    {
      title: 'Kaarvi Foods',
      description:
        'Kaarvi Foods - The manufacturer of Freeze-Dried Products. It is developed with Vue.js that showcases my entrepreneurial spirit. This project combines modern front-end techniques with a smooth, intuitive user experience to provide customers easy access to a variety of delicious meals. The website leverages Vue.js for reactive UI components and seamless interactions, reflecting my passion for building performant and scalable web applications.',
      url: 'https://kaarvifoods.com',
      icon: ShoppingBag,
      color: 'from-orange-500 to-red-600',
      tags: [],
      image: kaarviImg,
    },
    {
      title: 'BSSB.cz',
      description:
        'A cultural website for Bhartiy Sanskrutik Sangha Brno, showcasing Indian festivals, cultural events, and activities organized in Brno, Czech Republic.',
      url: 'https://bssb.cz',
      icon: Building,
      color: 'from-blue-500 to-blue-700',
      tags: [],
      image: bssbImg,
    },
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Delivering impactful solutions that drive business growth and user satisfaction
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative bg-slate-50 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className={`absolute top-6 right-6 w-14 h-14 bg-gradient-to-br ${project.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                  <project.icon className="text-white" size={28} />
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 bg-white rounded-full text-sm font-medium text-slate-700 border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${project.color} text-white font-medium rounded-xl hover:shadow-lg transition-all hover:scale-105`}
                >
                  <span>Visit Project</span>
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-16 p-12 bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl text-center transition-all duration-1000 ${
            isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Let's Build Something Amazing Together
          </h3>
          <p className="text-lg text-blue-200 mb-8 max-w-2xl mx-auto">
            Have a project in mind? I'm always open to discussing new opportunities
            and innovative ideas.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-white text-slate-900 font-medium rounded-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
