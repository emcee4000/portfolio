function About() {
  const facts = [
    { label: "University", value: "Metropolitan University" },
    { label: "Program", value: "CSE, 3rd Year" },
    { label: "Focus", value: "Data Science & ML" },
    { label: "Learning", value: "Python, ML, React" },
    { label: "Based in", value: "Sylhet, Bangladesh" },
  ];

  return (
    <section id="about" className="py-24 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT: heading + paragraph */}
        <div>
          <h2 className="font-mono text-4xl font-bold text-white mb-8">
            About
          </h2>

          <p className="text-slate-400 text-lg leading-8">
            I'm a Computer Science and Engineering student with a strong interest in machine learning, data
            science, and research. I enjoy learning through practical projects while
            building my skills in Python, SQL, databases, and web technologies.
            My long-term goal is to build a career in ML research and data
            science.
          </p>
        </div>

        {/* RIGHT: info card */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-8">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">
            Quick Facts
          </h3>

          <div className="divide-y divide-slate-700">
            {facts.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-4"
              >
                <span className="font-mono text-cyan-400">{item.label}</span>
                <span className="text-slate-300 text-right">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
