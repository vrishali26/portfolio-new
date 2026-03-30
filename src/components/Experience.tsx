import { Building2, MapPin, Calendar, TrendingUp } from 'lucide-react';
import { useInView } from '../hooks/useInView';

export function Experience() {
  const { ref, isInView } = useInView();

  const experiences = [
    {
      company: 'Paylocity',
      role: 'Senior Software Engineer',
      location: 'Brno, Czech Republic',
      period: 'Current',
      years: '1 year',
      description:
        'Leading development of enterprise HR and payroll solutions, architecting scalable systems serving thousands of users.',
      color: 'from-blue-500 to-blue-700',
      highlights: ['Enterprise Architecture', 'Team Leadership', 'HR/Payroll Systems'],
    },
    {
      company: 'Enverus',
      role: 'Senior Software Engineer',
      location: 'Brno, Czech Republic',
      period: '2024 - 2025',
      years: '1 year',
      description:
        'Developed energy industry analytics platforms, implementing data-intensive applications for market intelligence.',
      color: 'from-emerald-500 to-emerald-700',
      highlights: ['Data Analytics', 'Product Development', 'Market Intelligence'],
    },
    {
      company: 'Eviden (Atos)',
      role: 'Consultant',
      location: 'Pune, India',
      period: '2022 - 2024',
      years: '2 years',
      description:
        'Built enterprise solutions for global clients in insurance domain, focusing on digital transformation and cloud migration projects.',
      color: 'from-amber-500 to-amber-700',
      highlights: ['Lead', 'VueJs', 'NodeJs', 'Insurance Domain'],
    },
    {
      company: 'Calsoft',
      role: 'Principal Development Engineer',
      location: 'Pune, India',
      period: '2019 - 2022',
      years: '3+ years',
      description:
        'Contributed to networking and telecommunications software, delivering high-performance solutions.',
      color: 'from-teal-500 to-teal-700',
      highlights: ['Networking', 'Telecom Software'],
    },
    {
      company: 'Capita',
      role: 'Software Consultant',
      location: 'Pune, India',
      period: '2017 - 2019',
      years: '1+ years',
      description:
        'Developed customer service platforms and business process management tools for UK-based operations.',
      color: 'from-rose-500 to-rose-700',
      highlights: ['Healthcare', 'Developer', 'Customer Service'],
    },
    {
      company: 'Synechron',
      role: 'Software Associate',
      location: 'Pune, India',
      period: '2014 - 2017',
      years: '3+ years',
      description:
        'Started career building financial services applications, gaining expertise in banking and capital markets.',
      color: 'from-cyan-500 to-cyan-700',
      highlights: ['Financial Services', 'Banking', 'Capital Markets'],
    },
  ];

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Professional Journey
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            12 years of transformative impact across leading technology companies, evolving from junior developer to senior architect
          </p>
        </div>

        {/* <div className="mb-12 p-8 bg-gradient-to-r from-blue-50 to-slate-50 rounded-2xl border border-blue-100">
          <div className="flex items-center gap-4 mb-4">
            <TrendingUp className="text-blue-600" size={28} />
            <h3 className="text-2xl font-bold text-slate-900">Career Timeline</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`text-center p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-pointer group`}
              >
                <div className="relative mb-3">
                  <div className={`w-12 h-12 mx-auto bg-gradient-to-br ${exp.color} rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <span className="text-white font-bold text-sm">{index + 1}</span>
                  </div>
                </div>
                <p className="font-semibold text-slate-900 text-sm mb-1">{exp.company}</p>
                <p className="text-xs text-slate-600">{exp.years}</p>
              </div>
            ))}
          </div>
        </div> */}

        <div className="grid lg:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-1000 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`h-full bg-white border-2 border-slate-200 rounded-2xl p-8 hover:border-blue-400 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 overflow-hidden`}>
                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${exp.color}`}></div>

                <div className="relative">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-2">
                        {exp.period}
                      </p>
                      <h3 className="text-3xl font-bold text-slate-900 mb-2">
                        {exp.company}
                      </h3>
                      <p className="text-lg font-semibold text-slate-700">
                        {exp.role}
                      </p>
                    </div>
                    <div className={`w-16 h-16 bg-gradient-to-br ${exp.color} rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Building2 className="text-white" size={32} />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mb-6">
                    <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full text-sm">
                      <MapPin size={14} className="text-slate-600" />
                      <span className="text-slate-700 font-medium">{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-full text-sm">
                      <Calendar size={14} className="text-blue-600" />
                      <span className="text-blue-700 font-medium">{exp.years}</span>
                    </div>
                  </div>

                  <p className="text-slate-600 leading-relaxed mb-6">
                    {exp.description}
                  </p>

                  <div className="pt-6 border-t border-slate-200">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
                      Key Achievements
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((highlight, idx) => (
                        <span
                          key={idx}
                          className={`px-3 py-1 text-xs font-medium text-white bg-gradient-to-r ${exp.color} rounded-full opacity-90 hover:opacity-100 transition-opacity`}
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-4xl font-bold text-slate-200">#{index + 1}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-16 p-12 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 rounded-3xl text-center transition-all duration-1000 ${
            isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Continuous Growth & Impact
          </h3>
          <p className="text-lg text-blue-200 mb-8 max-w-2xl mx-auto">
            Over a decade of hands-on experience building scalable solutions, mentoring teams, and driving innovation across diverse industries from fintech to enterprise software.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-300 mb-2">12+</div>
              <p className="text-blue-200">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-300 mb-2">6</div>
              <p className="text-blue-200">Leading Companies</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-300 mb-2">2+</div>
              <p className="text-blue-200">International Markets</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
