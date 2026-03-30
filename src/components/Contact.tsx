import { Mail, MapPin, Linkedin, Github, Send } from 'lucide-react';
import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import emailjs from "emailjs-com";

export function Contact() {
  const { ref, isInView } = useInView();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Data:', formData);

    emailjs
      .send(
        'service_daznnzr',
        'template_xjtjbam',
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        'Vqjnjs3JppsBD5saU'
      )
      .then(
        (result: any) => {
          console.log(result.text);
          // alert('Message sent successfully!');
          setFormData({ name: '', email: '', message: '' });
        },
        (error: any) => {
          console.error(error.text);
          // alert('Something went wrong. Please try again.');
        }
      );
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Let's discuss how we can work together to bring your ideas to life
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-12">
          <div
            className={`transition-all duration-1000 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-3xl p-12 text-white h-full">
              <h3 className="text-3xl font-bold mb-8">Contact Information</h3>

              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="text-blue-300" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Email</p>
                    <a
                      href="mailto:vrishali.joshi26@gmail.com"
                      className="text-blue-200 hover:text-white transition-colors"
                    >
                      vrishali.joshi26@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-blue-300" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Location</p>
                    <p className="text-blue-200">Brno, Czech Republic</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/20 pt-8">
                <p className="text-lg font-semibold mb-4">Connect With Me</p>
                <div className="flex gap-4">
                  <a
                    href="https://www.linkedin.com/in/vrishalijoshi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all hover:scale-110"
                  >
                    <Linkedin size={24} />
                  </a>
                  <a
                    href="https://github.com/vrishali26"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all hover:scale-110"
                  >
                    <Github size={24} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* <div
            className={`transition-all duration-1000 ${
              isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-10 shadow-lg">
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                  placeholder="Your name"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Message
                </label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-medium rounded-xl hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send size={20} />
              </button>
            </form>
          </div> */}
        </div>
      </div>

      <footer className="mt-24 pt-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-slate-600">
            ©2025 Vrishali Joshi. Crafted with precision and passion.
          </p>
        </div>
      </footer>
    </section>
  );
}
