const projects = [
  {
    title: "ParkSmart Terminal 🚗",
    description:
      "A parking management system designed to manage parking spaces and provide a convenient parking experience.",
    technologies: ["React", "JavaScript", "Database"],
    github: "https://github.com/emcee4000/parksmart-terminal",
  },
  {
    title: "Student Grade Converter🎓",
    description:
      "A Java-based application for calculating and converting student grades through a simple graphical interface.",
    technologies: ["Java", "Swing"],
    github: "https://github.com/emcee4000/Student-grade-converter",
  },
  {
    title: "Personal Portfolio 🪪",
    description:
      "A responsive portfolio website built to showcase my skills, projects, education and experience.",
    technologies: ["React", "Tailwind CSS"],
    github: "",
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Things I've <span className="text-cyan-400">built</span>
        </h2>
        <div className="mt-5 mb-12 h-1 w-20 rounded-full bg-cyan-400" />

        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950 p-6 transition hover:-translate-y-1 hover:border-cyan-400"
            >
              <h3 className="text-2xl font-bold text-white">{project.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-6">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block rounded-lg bg-cyan-400 px-5 py-2.5 font-semibold text-slate-950 hover:bg-cyan-300 transition"
                  >
                    View Code
                  </a>
                ) : (
                  <span className="text-sm text-slate-400">Code coming soon</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
