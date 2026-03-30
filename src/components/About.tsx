import { Code2, Palette, Zap, Globe } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export function About() {
  const { ref, isInView } = useInView();

  const skills = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description: 'Expert in modern web technologies, from responsive front-ends to scalable back-end systems.',
    },
    {
      icon: Palette,
      title: 'UI/UX Excellence',
      description: 'Creating intuitive, beautiful interfaces that users love and businesses need.',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Building lightning-fast applications with exceptional user experiences.',
    },
    {
      icon: Globe,
      title: 'Global Experience',
      description: '12 years across international markets, delivering enterprise-grade solutions.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A passionate software engineer with over a decade of experience building
            exceptional digital products for leading companies across Europe and India.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`p-8 bg-slate-50 rounded-2xl hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center mb-6">
                <skill.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {skill.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>

        <div
          className={`mt-16 p-12 bg-gradient-to-br from-blue-50 to-slate-50 rounded-3xl transition-all duration-1000 ${
            isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              Building the Future, One Line at a Time
            </h3>
            <p className="text-lg text-slate-700 leading-relaxed mb-8">
              My journey spans 12 years of transforming complex business requirements into
              elegant, scalable solutions. Currently contributing to innovation at Paylocity
              in Prague, I bring a wealth of international experience from working with
              industry leaders like Enverus, Atos, Calsoft, Capita, and Synechron.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['HTML5', 'CSS3', 'VueJs', 'React', 'Angular', 'JavaScript', 'TypeScript', 'Node.js', 'AWS', 'Docker', 'PostgreSQL', 'MongoDB'].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-5 py-2 bg-white rounded-full text-sm font-medium text-slate-700 shadow-sm"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
