function Skills() {
  const categories = [
    {
      id: "01",
      title: "Programming Languages",
      note: "Core problem-solving and software foundations",
      items: ["Python", "Java", "C", "C++"],
    },
    {
      id: "02",
      title: "Web Development",
      note: "Building responsive interfaces",
      items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    },
    {
      id: "03",
      title: "Databases",
      note: "Designing and querying data",
      items: ["MySQL"],
    },
    {
      id: "04",
      title: "Tools & Workflow",
      note: "Version control and collaboration",
      items: ["Git", "GitHub"],
    },
  ];

  const learning = ["Machine Learning", "Data Science", "Data Analysis"];

  return (
    <section id="skills" className="py-24 px-6 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* heading */}
        <div className="mb-14">
          
          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-white">
            My <span className="text-cyan-400">toolkit</span>
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400">
            Technologies I use to build projects, grouped by what I use them for.
          </p>
        </div>

        {/* category cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group rounded-2xl border border-slate-800 bg-slate-950 p-7 transition hover:-translate-y-1 hover:border-cyan-400"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">{cat.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{cat.note}</p>
                </div>
                <span className="font-mono text-3xl font-bold text-slate-700 transition group-hover:text-cyan-400">
                  {cat.id}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* currently learning strip */}
        <div className="mt-8 rounded-2xl border border-dashed border-cyan-400 bg-slate-950 p-7">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <p className="font-mono text-sm text-cyan-400">currently exploring</p>
              <h3 className="mt-1 text-xl font-bold text-white">
                Growing toward ML research
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {learning.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
