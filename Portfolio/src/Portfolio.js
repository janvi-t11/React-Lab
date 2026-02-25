import React, { useState, useEffect } from 'react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: 'Health Alert Platform',
      description: 'Built a citizen-driven platform enabling users to report diseases, pollution, and food contamination. Designed robust database architecture with MongoDB and integrated OpenAI API for intelligent severity analysis. Led complete execution from ideation through deployment.',
      tech: ['MERN Stack', 'MongoDB', 'OpenAI API', 'React.js', 'Node.js'],
      demo: 'https://healthalertplatform.netlify.app/',
      github: 'https://github.com/janvi-t11/Health-alert.git'
    },
    {
      title: 'AI Summarize Chrome Extension',
      description: 'Developed a lightweight Chrome extension delivering one-click web content summarization. Leveraged Google Gemini API to generate concise, human-like summaries with a minimal, distraction-free UI for enhanced reading experience.',
      tech: ['JavaScript', 'Chrome Extension API', 'Gemini API', 'HTML/CSS'],
      github: 'https://github.com/janvi-t11/AI_Summarizer'
    },
    {
      title: 'FinWise Planner',
      description: 'Created an AI-powered personal finance manager for expense tracking, savings goals, and spending analysis. Integrated Amazon Bedrock to deliver personalized AI budgeting advice with real-time planning insights.',
      tech: ['PartyRock', 'Amazon Bedrock', 'AI/ML', 'AWS'],
      demo: 'https://partyrock.aws/u/Janvithakre/4_xZoQH-E/FinWise-Planner',
      github: 'https://github.com/janvi-t11'
    },
    {
      title: 'Daily Planner',
      description: 'Engineered a productivity-focused web application enabling efficient task organization, priority setting, and daily goal tracking with an intuitive, user-friendly interface.',
      tech: ['React', 'JavaScript', 'CSS3', 'Local Storage'],
      demo: 'https://daily-plann.netlify.app/',
      github: 'https://github.com/janvi-t11/Daily-planner'
    }
  ];

  const skills = {
    'Programming Languages': ['Java', 'Python', 'JavaScript'],
    'Frontend & Backend': ['HTML', 'CSS', 'React.js', 'Node.js', 'Express.js'],
    'Databases & Cloud': ['MongoDB', 'AWS (EC2, S3, Lambda)'],
    'Core CS Subjects': ['Data Structures', 'Algorithms', 'OOP', 'DBMS', 'Operating Systems'],
    'Other Skills': ['Web Applications', 'Web Architecture', 'Project Management', 'IoT (Minor)']
  };

  const achievements = [
    'AWS AI & ML Scholarship Recipient – Sponsored by AWS for Future AWS Business Intelligence Engineer Nanodegree',
    'Amazon ML Foundations (AWS & Udacity) – Learned ML basics, model training, and evaluation using Python',
    'Generative AI (Udacity) – Hands-on experience with LLMs and prompt-based AI applications',
    'Postman API Fundamentals Student Expert – Verified by Postman',
    'Built 3+ production-ready projects with AI/ML integration',
    'Led end-to-end project execution from ideation to deployment'
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Janvi Thakre
            </h1>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'projects', 'skills', 'achievements', 'education', 'contact'].map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="capitalize hover:text-purple-400 transition-colors"
                >
                  {section === 'home' ? 'Home' : section.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-4xl text-center">
          <div className="mb-8">
            <img 
              src="/profile.jpg" 
              alt="Janvi Thakre" 
              className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-purple-500 shadow-lg shadow-purple-500/50 object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-purple-500 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-6xl font-bold text-white" style={{display: 'none'}}>
              JT
            </div>
          </div>
          <div className="mb-6">
            <p className="text-purple-400 text-lg mb-2">Hello, I'm</p>
            <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Janvi Thakre
            </h1>
            <p className="text-3xl md:text-4xl font-semibold text-gray-300 mb-4">
              AI & Full Stack Developer
            </p>
            <p className="text-xl text-gray-400 mb-2">+91 79727 54921 | Mumbai, Maharashtra</p>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Innovative software developer passionate about solving real-world problems and building scalable solutions with AI/ML integration
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button
              onClick={() => scrollToSection('projects')}
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 border-2 border-purple-500 rounded-lg font-semibold hover:bg-purple-500/10 transition-all"
            >
              Contact Me
            </button>
            <a
              href="https://www.linkedin.com/in/janvithakre1101/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-gray-800 rounded-lg font-semibold hover:bg-gray-700 transition-all"
            >
              View LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <p className="text-lg text-gray-300 leading-relaxed mb-4">
              Innovative software developer passionate about solving real-world problems, demonstrating ownership from idea to execution, and building scalable solutions. Skilled in web application development, cloud fundamentals, and applying AI/ML to practical use cases.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Currently pursuing B.Tech in Computer Science & Engineering with a minor in Internet of Things (IoT) at Government College of Engineering, Aurangabad. Focused on creating impactful solutions that bridge technology and real-world challenges.
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 hover:border-purple-500 transition-all hover:shadow-xl hover:shadow-purple-500/20">
                <h3 className="text-2xl font-bold mb-3 text-purple-400">{project.title}</h3>
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 font-semibold">
                      Live Demo →
                    </a>
                  )}
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-300 font-semibold">
                    GitHub →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
                <h3 className="text-xl font-bold mb-4 text-purple-400">{category}</h3>
                <ul className="space-y-2">
                  {items.map((skill, i) => (
                    <li key={i} className="text-gray-300 flex items-center">
                      <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="achievements" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Certifications & Achievements</h2>
          <div className="grid gap-4">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 flex items-start">
                <span className="text-purple-400 text-2xl mr-4">✓</span>
                <p className="text-gray-300 text-lg">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Education</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <h3 className="text-2xl font-bold text-purple-400 mb-2">Bachelor of Technology</h3>
            <p className="text-xl text-gray-300 mb-2">Computer Science & Engineering</p>
            <p className="text-gray-400 mb-2">Government College of Engineering, Aurangabad (Maharashtra)</p>
            <p className="text-gray-400 mb-2">Expected Graduation: June 2027 | CGPA: 6.4/10</p>
            <p className="text-gray-300 mb-3">
              <strong>Relevant Coursework:</strong> Data Structures, OOP, DBMS, Operating Systems
            </p>
            <p className="text-gray-300">
              <strong>Minor:</strong> Internet of Things (IoT)
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Let's Connect</h2>
          <p className="text-xl text-gray-400 mb-12">
            I'm always open to discussing new opportunities, collaborations, or innovative projects.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <a href="mailto:janvithakre37@gmail.com" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-purple-500 transition-all">
              <div className="text-4xl mb-4">📧</div>
              <h3 className="text-lg font-semibold mb-2">Email</h3>
              <p className="text-purple-400">janvithakre37@gmail.com</p>
            </a>
            <a href="https://github.com/janvi-t11" target="_blank" rel="noopener noreferrer" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-purple-500 transition-all">
              <div className="text-4xl mb-4">💻</div>
              <h3 className="text-lg font-semibold mb-2">GitHub</h3>
              <p className="text-purple-400">@janvi-t11</p>
            </a>
            <a href="https://www.linkedin.com/in/janvithakre1101/" target="_blank" rel="noopener noreferrer" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-purple-500 transition-all">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-lg font-semibold mb-2">LinkedIn</h3>
              <p className="text-purple-400">Janvi Thakre</p>
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2026 Janvi Thakre. Built with React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
