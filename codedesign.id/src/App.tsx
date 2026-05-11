/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Code2, 
  ShoppingBag, 
  Palette, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X, 
  Mail, 
  MapPin, 
  Phone,
  Instagram,
  Linkedin,
  Twitter,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#home' },
    { name: 'Layanan', href: '#services' },
    { name: 'Portofolio', href: '#portfolio' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Kontak', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-brand-deep rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">C</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            codedesign<span className="text-brand-deep">.id</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-brand-deep transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact"
            className="bg-brand-deep text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all shadow-lg shadow-brand-deep/20"
          >
            Mulai Sekarang
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-900"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-4 text-base font-medium text-slate-600 hover:text-brand-deep"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="px-3 pt-4">
                <a 
                  href="#contact"
                  className="block w-full text-center bg-brand-deep text-white px-5 py-3 rounded-xl text-base font-semibold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Mulai Sekarang
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-brand-sky/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-brand-deep/5 rounded-full blur-3xl -z-10" />

      <div className="section-container">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-deep/10 text-brand-deep text-xs font-bold uppercase tracking-wider mb-6">
              Ekselensi Digital
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.1] text-slate-900 mb-6">
              Kami merancang & membangun <span className="text-brand-deep">pengalaman digital</span> elit.
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Transformasikan bisnis Anda melalui arsitektur web modern, desain visual yang memukau, dan strategi yang berfokus pada pengguna untuk mendorong pertumbuhan.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="#contact"
                className="group w-full sm:w-auto bg-brand-deep text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-opacity-95 transition-all shadow-xl shadow-brand-deep/30 flex items-center justify-center gap-2"
              >
                Mulai Sekarang
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#portfolio"
                className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-brand-deep hover:text-brand-deep transition-all flex items-center justify-center"
              >
                Lihat Portofolio
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" 
                alt="Workspace" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* UI Card Accents */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 md:-right-12 z-20 bg-white p-4 rounded-xl shadow-lg border border-slate-100 hidden sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="text-green-600 w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">Tingkat Konversi</div>
                  <div className="text-lg font-bold text-slate-900">+142%</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: 'Web Kustom',
      description: 'Aplikasi web berperforma tinggi dan skalabel yang dibangun dengan framework dan arsitektur modern terbaru.',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      icon: <ShoppingBag className="w-8 h-8" />,
      title: 'E-commerce',
      description: 'Toko online yang dioptimalkan untuk konversi, dirancang untuk memberikan pengalaman belanja yang mulus.',
      color: 'bg-purple-50 text-purple-600'
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: 'Desain UI/UX',
      description: 'Desain antarmuka yang tidak hanya indah, tetapi juga intuitif dan fokus pada kebutuhan pengguna.',
      color: 'bg-orange-50 text-orange-600'
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: 'Optimasi SEO',
      description: 'Optimasi teknis dan konten strategis untuk memastikan bisnis Anda muncul saat pelanggan mencarinya.',
      color: 'bg-teal-50 text-teal-600'
    }
  ];

  return (
    <section id="services" className="bg-slate-50 py-20 lg:py-32">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Layanan yang dirancang untuk pertumbuhan</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Kami menggabungkan keahlian teknis dengan strategi kreatif untuk menghadirkan solusi digital lengkap yang memajukan bisnis Anda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-slate-100 hover:border-brand-deep/20 hover:shadow-xl transition-all group"
            >
              <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#contact" className="text-brand-deep font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                Pelajari lebih lanjut <ChevronRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<null | typeof projects[0]>(null);

  const projects = [
    {
      title: 'Zenith Architecture',
      category: 'Desain Web / Pengembangan',
      image: '/src/assets/images/regenerated_image_1778480410680.png',
      description: 'Platform digital modern untuk firma arsitektur global, berfokus pada visualisasi proyek berskala besar dengan performa tinggi.',
      tags: ['React', 'Three.js', 'Tailwind', 'Framer Motion'],
      year: '2024'
    },
    {
      title: 'Lumina Skincare',
      category: 'E-commerce',
      image: '/src/assets/images/regenerated_image_1778480414521.jpg',
      description: 'Toko online premium dengan sistem manajemen inventaris kustom dan integrasi pembayaran mulus untuk pasar Asia Tenggara.',
      tags: ['Next.js', 'Shopify Plus', 'Node.js', 'PostgreSQL'],
      year: '2023'
    },
    {
      title: 'Nexus Analytics',
      category: 'SaaS / Dashboard',
      image: '/src/assets/images/regenerated_image_1778480413359.jpg',
      description: 'Dashboard analitik real-time yang memproses jutaan data per hari dengan antarmuka yang sangat intuitif dan responsif.',
      tags: ['React', 'D3.js', 'Firebase', 'TypeScript'],
      year: '2024'
    },
    {
      title: 'Vanguard Fitness',
      category: 'Desain Aplikasi',
      image: '/src/assets/images/regenerated_image_1778480415526.jpg',
      description: 'Aplikasi kebugaran yang dipersonalisasi dengan fitur pelacakan nutrisi dan komunitas sosial terintegrasi.',
      tags: ['React Native', 'Expo', 'GraphQL', 'AWS'],
      year: '2023'
    },
  ];

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-white">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 lg:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl text-left"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Dibuat dengan presisi dan <span className="text-brand-deep">dedikasi tinggi</span></h2>
            <p className="text-lg text-slate-600">
              Lihat beberapa proyek terbaru kami di mana kami membantu brand mendefinisikan ulang kehadiran digital mereka melalui inovasi yang bermakna.
            </p>
          </motion.div>
          <motion.a 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href="#" 
            className="group flex items-center gap-2 text-brand-deep font-bold text-lg"
          >
            <span className="border-b-2 border-brand-deep pb-0.5 group-hover:pr-4 transition-all duration-300">Lihat semua proyek</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-slate-100 shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-brand-deep/10">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-500 delay-100 shadow-lg">
                    <ArrowRight className="w-6 h-6 text-brand-deep" />
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-brand-sky text-xs font-bold uppercase tracking-wider px-2 py-1 bg-brand-sky/10 rounded-md">
                      {project.category}
                    </span>
                    <span className="text-slate-400 text-xs font-medium">{project.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-brand-deep transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>
                <div className="w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center group-hover:bg-brand-deep group-hover:border-brand-deep group-hover:text-white transition-all duration-300">
                  <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-full max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 bg-white/10 backdrop-blur-md text-white md:text-slate-900 md:bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center transition-colors"
                id="close-modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-1 p-8 sm:p-12 overflow-y-auto">
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 bg-brand-deep/10 text-brand-deep text-xs font-bold rounded-full uppercase tracking-wider">
                    {selectedProject.category}
                  </span>
                  <span className="text-slate-400 text-sm">{selectedProject.year}</span>
                </div>
                
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight tracking-tight">
                  {selectedProject.title}
                </h3>
                
                <p className="text-lg text-slate-600 leading-relaxed mb-10">
                  {selectedProject.description}
                </p>

                <div className="mb-10">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4">Teknologi yang Digunakan</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="px-4 py-2 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg border border-slate-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-100">
                  <button className="flex-1 bg-brand-deep text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg shadow-brand-deep/20 flex items-center justify-center gap-2">
                    Lihat Proyek Live <ArrowRight className="w-5 h-5" />
                  </button>
                  <button onClick={() => setSelectedProject(null)} className="flex-1 border border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Process = () => {
  const steps = [
    { number: '01', title: 'Strategi', desc: 'Kami menyelami tujuan bisnis, pasar, dan kebutuhan pengguna Anda untuk membangun fondasi taktis yang kuat.' },
    { number: '02', title: 'Desain', desc: 'Merancang cetak biru estetika dan fungsional yang mendefinisikan bahasa visual dan interaktif produk Anda.' },
    { number: '03', title: 'Bangun', desc: 'Tim teknik kami menghidupkan desain dengan kode yang bersih, efisien, dan skalabel.' },
    { number: '04', title: 'Luncurkan', desc: 'Pengujian dan optimasi ketat yang mengarah pada penerapan yang lancar dan dukungan berkelanjutan.' }
  ];

  return (
    <section id="process" className="bg-brand-deep py-20 lg:py-32 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-96 h-96 border border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] border border-white rounded-full" />
      </div>

      <div className="section-container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Pendekatan sistematis kami</h2>
          <p className="text-lg text-blue-100 opacity-80">
            Desain bukan hanya tentang tampilan. Ini tentang perjalanan terstruktur dari konsep hingga kesuksesan komersial.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="text-6xl lg:text-8xl font-black text-white/10 absolute -top-10 -left-4">
                {step.number}
              </div>
              <h3 className="text-2xl font-bold mb-4 relative z-10">{step.title}</h3>
              <p className="text-blue-100 opacity-70 leading-relaxed relative z-10">
                {step.desc}
              </p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 -right-6 w-12 h-px bg-white/20" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Andi Wijaya",
      role: "CEO TechFlow",
      content: "CodeDesign benar-benar mengubah cara pelanggan melihat brand kami. Website baru kami tidak hanya cantik, tapi konversinya naik 40% dalam sebulan.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Siska Pratama",
      role: "Marketing Director Lumina",
      content: "Sangat profesional. Mereka mendengarkan kebutuhan kami dengan detail dan memberikan solusi yang melebihi ekspektasi. Sangat direkomendasikan!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Budi Harjo",
      role: "Founder Kopi Kita",
      content: "Membangun e-commerce dengan mereka adalah keputusan terbaik. Sistemnya sangat stabil dan mudah digunakan oleh tim internal kami.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    }
  ];

  return (
    <section className="py-20 lg:py-32 bg-slate-50 overflow-hidden">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Dipercaya oleh para inovator</h2>
          <p className="text-lg text-slate-600">Apa yang klien kami katakan tentang pengalaman mereka bekerja bersama tim CodeDesign.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-slate-700 italic mb-8 leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <div className="font-bold text-slate-900">{testimonial.name}</div>
                  <div className="text-xs text-slate-500 font-medium">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Berapa biaya pembuatan sebuah website?",
      a: "Setiap proyek unik, jadi biaya bervariasi tergantung pada kompleksitas. Namun, proyek standar kami biasanya mulai dari Rp 10 Juta untuk desain kustom dan pengembangan."
    },
    {
      q: "Berapa lama waktu pengerjaan proyek?",
      a: "Website standar biasanya memakan waktu 4-6 minggu. Untuk platform e-commerce kustom atau aplikasi SaaS, bisa memakan waktu 8-12 minggu."
    },
    {
      q: "Apakah website saya akan SEO-friendly?",
      a: "Tentu! Kami membangun setiap website dengan optimasi teknis SEO terbaik sejak awal—termasuk kecepatan loading tinggi dan strukur data yang tepat."
    },
    {
      q: "Apakah saya bisa melakukan revisi?",
      a: "Ya, kami menyertakan paket revisi dalam setiap kontrak untuk memastikan hasil akhir benar-benar sesuai dengan visi dan ekspektasi Anda."
    }
  ];

  return (
    <section id="faq" className="py-20 lg:py-32 bg-white">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="lg:w-1/3">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Ada pertanyaan? Kami punya jawabannya.</h2>
            <p className="text-lg text-slate-600 mb-8">Masih bingung? Hubungi kami langsung via WhatsApp untuk diskusi yang lebih mendalam.</p>
            <a href="#contact" className="inline-flex items-center gap-2 text-brand-deep font-bold border-b-2 border-brand-deep pb-1 hover:text-opacity-80 transition-all">
              Hubungi tim kami <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          <div className="lg:w-2/3 space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="text-lg font-bold text-slate-900">{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center transition-transform ${openIndex === i ? 'rotate-180 bg-brand-deep border-brand-deep text-white' : ''}`}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const LogoCloud = () => {
  return (
    <div className="py-16 border-y border-slate-100 bg-white">
      <div className="section-container">
        <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-12">
          Dipercaya oleh Perusahaan Terkemuka
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-32 transition-all duration-700">
          {["Microsoft", "Spotify", "Amazon", "Discord", "Slack"].map((brand) => (
            <motion.span 
              whileHover={{ scale: 1.1, color: "#00A3E0" }}
              key={brand} 
              className="text-2xl lg:text-3xl font-black text-slate-300 cursor-default transition-all duration-300"
            >
              {brand.toUpperCase()}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Stats = () => {
  const stats = [
    { label: "Proyek Selesai", value: "150+" },
    { label: "Klien Puas", value: "80+" },
    { label: "Tahun Pengalaman", value: "8+" },
    { label: "Ahli Digital", value: "12" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="section-container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="text-4xl lg:text-6xl font-black text-slate-900 mb-2 group-hover:text-brand-deep transition-colors">
                {stat.value}
              </div>
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/628983317309"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
    >
      <div className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat admin kami langsung
      </div>
      <Phone className="w-6 h-6" />
    </motion.a>
  );
};

const Blog = () => {
  const posts = [
    {
      title: "Tren Desain Web 2024 yang Harus Anda Ketahui",
      category: "Design",
      date: "12 Mei, 2024",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Cara Meningkatkan Konversi E-commerce hingga 200%",
      category: "Marketing",
      date: "10 Mei, 2024",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600"
    },
    {
      title: "Mengapa Kecepatan Website Adalah Segalanya",
      category: "Development",
      date: "08 Mei, 2024",
      image: "/src/assets/images/regenerated_image_1778482663955.jpg"
    }
  ];

  return (
    <section id="blog" className="py-24 lg:py-40 bg-slate-50/50">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[2px] bg-brand-deep rounded-full" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-deep">Pikiran & Wawasan</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-[1.1]">
              Wawasan & Berita <span className="text-slate-400 italic font-serif">Terbaru</span>
            </h2>
            <p className="text-xl text-slate-500 font-medium">Pelajari tren teknologi dan strategi bisnis digital terbaru dari tim ahli kami.</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-3 bg-white px-8 py-4 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 text-slate-900 font-black text-xs uppercase tracking-widest hover:bg-brand-deep hover:text-white transition-all duration-500"
          >
            Lihat Semua Artikel 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] transition-all duration-700 cursor-pointer flex flex-col h-full"
            >
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="absolute top-8 left-8 px-5 py-2 bg-white/90 backdrop-blur-md rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 shadow-xl shadow-black/5">
                  {post.category}
                </div>
              </div>
              <div className="p-10 flex flex-col flex-1">
                <div className="text-[10px] font-black text-slate-400 mb-4 uppercase tracking-widest flex items-center gap-2">
                  <div className="w-1 h-1 bg-brand-deep rounded-full" />
                  {post.date}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-brand-deep transition-colors leading-[1.3] mb-6 flex-1">
                  {post.title}
                </h3>
                <div className="flex items-center gap-2 text-brand-deep text-[10px] font-black uppercase tracking-[0.2em] group-hover:translate-x-2 transition-transform duration-500">
                  Baca Selengkapnya
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    brief: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const whatsappNumber = "628983317309";
    const message = `Halo Team Code!%0A%0ASaya ingin konsultasi proyek.%0A%0A*Detail:*%0A- Nama: ${formData.name}%0A- Email: ${formData.email}%0A- Perusahaan: ${formData.company || '-'}%0A- Brief: ${formData.brief}`;
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-white">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 tracking-tight">Ayo bangun sesuatu yang luar biasa bersama</h2>
            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
              Siap untuk membawa kehadiran digital Anda ke tingkat berikutnya? Isi formulir atau hubungi kami secara langsung—kami ingin mendengar visi Anda.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="text-brand-deep w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Email kami</div>
                  <div className="text-lg font-semibold text-slate-900">codedesign.id@gmail.com</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="text-brand-deep w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">WhatsApp</div>
                  <div className="text-lg font-semibold text-slate-900">+62 898 3317 309</div>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="text-brand-deep w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-slate-500 font-bold uppercase tracking-wider mb-1">Studio Kami</div>
                  <div className="text-lg font-semibold text-slate-900">Tukad Banyunung, Gang G No 5, Denpasar Bali</div>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1 bg-white p-8 lg:p-12 rounded-3xl shadow-2xl shadow-slate-200 border border-slate-100 min-h-[500px] flex flex-col justify-center"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6" 
                  onSubmit={handleSubmit}
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Lengkap</label>
                      <input 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        type="text" 
                        placeholder="Contoh: Budi Santoso"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-deep/20 focus:border-brand-deep transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Alamat Email</label>
                      <input 
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email" 
                        placeholder="budi@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-deep/20 focus:border-brand-deep transition-all"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Nama Perusahaan</label>
                    <input 
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      type="text" 
                      placeholder="PT Global Teknologi"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-deep/20 focus:border-brand-deep transition-all"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Ringkasan Proyek</label>
                    <textarea 
                      required
                      name="brief"
                      value={formData.brief}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Ceritakan tentang proyek, tujuan, dan lini masa Anda..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-deep/20 focus:border-brand-deep transition-all resize-none"
                    ></textarea>
                  </div>
                  
                  <button 
                    disabled={isSubmitting}
                    type="submit"
                    className={`w-full bg-brand-deep text-white py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                      isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-xl hover:shadow-brand-deep/20'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sedang Menghubungkan...
                      </>
                    ) : (
                      <>
                        Konsultasi Gratis via WhatsApp
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-400">
                    Biasanya membalas dalam 24 jam. Tanpa ikatan.
                  </p>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="text-green-600 w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Mengarahkan ke WhatsApp...</h3>
                  <p className="text-slate-600 mb-8 max-w-sm mx-auto leading-relaxed">
                    Terima kasih! Kami sedang menyiapkan pesan Anda di WhatsApp. Silakan klik kirim pada aplikasi WhatsApp untuk memulai sesi strategi gratis Anda.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-brand-deep font-bold border-b-2 border-brand-deep pb-1 hover:text-opacity-80 transition-all text-sm uppercase tracking-wider"
                  >
                    Kembali ke Formulir
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-800 pb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-full lg:col-span-1">
            <div className="flex items-center space-x-2 text-white mb-6">
              <div className="w-8 h-8 bg-brand-deep rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <span className="text-xl font-bold tracking-tight">
                codedesign<span className="text-brand-deep">.id</span>
              </span>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-xs mb-8">
              Agensi branding dan pengembangan web premium yang berkomitmen untuk membantu startup dan perusahaan berskala melalui inovasi desain.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-slate-800 rounded-full flex items-center justify-center hover:border-brand-deep hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 border border-slate-800 rounded-full flex items-center justify-center hover:border-brand-deep hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 border border-slate-800 rounded-full flex items-center justify-center hover:border-brand-deep hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Jelajahi</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#home" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Layanan</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Portofolio</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Proses Kami</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Layanan</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Desain Web Kustom</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Solusi E-commerce</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Aplikasi Mobile First</a></li>
              <li><a href="#" className="hover:text-white transition-colors">SEO & Performa</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Kontak</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-deep" /> codedesign.id@gmail.com
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-deep" /> +62 898 3317 309
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-deep shrink-0" /> Tukad Banyunung, Gang G No 5, Denpasar Bali
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-600">
        <p>&copy; {new Date().getFullYear()} codedesign.id. Hak cipta dilindungi undang-undang.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-slate-400">Kebijakan Privasi</a>
          <a href="#" className="hover:text-slate-400">Syarat & Ketentuan</a>
          <a href="#" className="hover:text-slate-400">Cookie</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <LogoCloud />
      <Services />
      <Stats />
      <Portfolio />
      <Process />
      <Testimonials />
      <FAQ />
      <Blog />
      <ContactForm />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

