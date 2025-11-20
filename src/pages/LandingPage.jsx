import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Database, Layout, Server, Terminal, Send, Mail } from 'lucide-react';

const LandingPage = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-secondary via-primary to-primary opacity-50"></div>
        <div className="container-custom relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-accent font-medium tracking-wide uppercase mb-4">Fullstack Developer</h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
              Edoardo Menicucci
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary mb-12 leading-relaxed max-w-2xl mx-auto">
              Crafting robust and scalable web applications with modern technologies.
              Specializing in the .NET ecosystem and modern frontend frameworks.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#contact" className="btn-primary w-full sm:w-auto">
                Get in Touch <ArrowRight className="ml-2" size={18} />
              </a>
              <a href="#experience" className="btn-outline w-full sm:w-auto">
                View Work
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -z-10"></div>
      </section>

      {/* About / Experience Section */}
      <section id="experience" className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Experience</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              My professional journey and academic background.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Altesia */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-secondary/50 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">Altesia</h3>
                  <p className="text-accent font-medium">Fullstack Developer</p>
                </div>
                <span className="text-sm text-text-secondary bg-primary/50 px-3 py-1 rounded-full">Current</span>
              </div>
              <p className="text-text-secondary mb-6">
                Developing enterprise-grade applications using the Microsoft ecosystem.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Angular', 'ASP.NET', '.NET', 'SQL Server'].map((tech) => (
                  <span key={tech} className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Academic */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-secondary/50 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">Academic Background</h3>
                  <p className="text-accent font-medium">University / Projects</p>
                </div>
                <span className="text-sm text-text-secondary bg-primary/50 px-3 py-1 rounded-full">Past</span>
              </div>
              <p className="text-text-secondary mb-6">
                Strong foundation in web development principles and database management.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Vue.js', 'Laravel', 'SQL', 'PHP'].map((tech) => (
                  <span key={tech} className="text-xs font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section-padding">
        <div className="container-custom">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeIn}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Technical Skills</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Layout className="w-8 h-8 text-accent" />, title: "Frontend", skills: ["React", "Vue", "Angular", "Tailwind CSS"] },
              { icon: <Server className="w-8 h-8 text-accent" />, title: "Backend", skills: [".NET / ASP.NET", "Laravel", "Node.js"] },
              { icon: <Database className="w-8 h-8 text-accent" />, title: "Database", skills: ["SQL Server", "MySQL", "PostgreSQL"] },
              { icon: <Terminal className="w-8 h-8 text-accent" />, title: "Tools", skills: ["Git", "VS Code", "Docker", "Azure"] },
            ].map((category, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-secondary/30 backdrop-blur-sm p-6 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="mb-4 bg-primary/50 w-14 h-14 rounded-lg flex items-center justify-center">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-text-secondary flex items-center">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mr-2"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto bg-primary rounded-2xl overflow-hidden shadow-2xl border border-white/5 flex flex-col md:flex-row">
            <div className="p-8 md:p-12 bg-accent text-primary md:w-2/5 flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-bold mb-4">Let's Talk</h3>
                <p className="text-primary/80 mb-8">
                  Interested in working together or have a question? Fill out the form and I'll get back to you as soon as possible.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail size={20} />
                  <span className="font-medium">contact@edoardo.dev</span>
                </div>
                {/* Add more contact info if needed */}
              </div>
            </div>

            <div className="p-8 md:p-12 md:w-3/5 bg-secondary">
              <form className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 bg-primary border border-white/10 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-white outline-none transition-all"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows="4" 
                    className="w-full px-4 py-3 bg-primary border border-white/10 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-white outline-none transition-all resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message <Send size={18} className="ml-2" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
