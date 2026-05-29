export default function Portfolio() {
  const projects = [
    {
      title: "Color Palette Generator",
      description:
        "A React JS project that generates beautiful random color palettes with copy-to-clipboard functionality.",
      tech: ["React", "JavaScript", "CSS"],
    },
    {
      title: "Video Streaming DSA Project",
      description:
        "A data structures based project focused on optimizing video streaming and buffering systems.",
      tech: ["DSA", "C++", "Algorithms"],
    },
    {
      title: "AI Presentation Project",
      description:
        "An AI-based startup presentation covering business model, market size, and future scope.",
      tech: ["AI", "Research", "Presentation"],
    },
  ];

  const skills = [
    "React JS",
    "JavaScript",
    "HTML",
    "CSS",
    "DSA",
    "C++",
    "Python",
    "Problem Solving",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-700">
        <h1 className="text-2xl font-bold tracking-wide">Shivam Portfolio</h1>
        <div className="flex gap-6 text-sm md:text-base">
          <a href="#about" className="hover:text-cyan-400 transition">About</a>
          <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
          <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
          <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center px-6 py-24">
        <div className="w-40 h-40 rounded-full bg-cyan-500 flex items-center justify-center text-5xl font-bold shadow-2xl mb-6">
          S
        </div>

        <h2 className="text-5xl md:text-6xl font-extrabold mb-4">
          Hi, I'm <span className="text-cyan-400">Shivam</span>
        </h2>

        <p className="max-w-2xl text-gray-300 text-lg leading-relaxed">
          A passionate student developer who loves building creative React JS projects,
          exploring AI, solving DSA problems, and learning new technologies.
        </p>

        <div className="flex gap-4 mt-8">
          <button className="bg-cyan-500 hover:bg-cyan-600 transition px-6 py-3 rounded-2xl font-semibold shadow-lg">
            View Projects
          </button>

          <button className="border border-cyan-400 hover:bg-cyan-400 hover:text-black transition px-6 py-3 rounded-2xl font-semibold">
            Download Resume
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-8 md:px-20 py-16">
        <h3 className="text-4xl font-bold mb-6 text-cyan-400">About Me</h3>

        <div className="bg-gray-900/70 p-8 rounded-3xl shadow-xl border border-gray-700">
          <p className="text-gray-300 text-lg leading-8">
            I am interested in coding, research, AI, and innovative technologies.
            I enjoy creating interactive web applications using React JS and solving
            challenging algorithmic problems. My goal is to become a skilled developer
            and researcher while building impactful projects.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="px-8 md:px-20 py-16 bg-black/30">
        <h3 className="text-4xl font-bold mb-10 text-cyan-400">Skills</h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-800 hover:bg-cyan-500 hover:text-black transition duration-300 rounded-2xl p-6 text-center shadow-lg font-semibold"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-8 md:px-20 py-16">
        <h3 className="text-4xl font-bold mb-10 text-cyan-400">Projects</h3>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 border border-gray-700 rounded-3xl p-6 shadow-xl hover:scale-105 transition duration-300"
            >
              <h4 className="text-2xl font-bold mb-4">{project.title}</h4>

              <p className="text-gray-300 mb-6 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="px-8 md:px-20 py-16 bg-black/40">
        <h3 className="text-4xl font-bold mb-8 text-cyan-400">Contact</h3>

        <div className="bg-gray-900 border border-gray-700 rounded-3xl p-8 shadow-xl max-w-2xl">
          <div className="space-y-4 text-lg text-gray-300">
            <p>📧 Email: yourname@gmail.com</p>
            <p>💻 GitHub: github.com/yourprofile</p>
            <p>🔗 LinkedIn: linkedin.com/in/yourprofile</p>
          </div>

          <button className="mt-8 bg-cyan-500 hover:bg-cyan-600 transition px-6 py-3 rounded-2xl font-semibold shadow-lg">
            Let's Connect
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-gray-700 text-gray-400">
        © 2026 Shivam Portfolio. All rights reserved.
      </footer>
    </div>
  );
}
