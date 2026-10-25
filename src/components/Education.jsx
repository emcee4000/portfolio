const education = [
  {
    degree: "Bachelor of Science in Computer Science & Engineering",
    school: "Metropolitan University Bangladesh",
    period: "2024 – 2027",
    note: "Currently pursuing my undergraduate degree",
  },
  {
    degree: "A Levels",
    school: "Mastermind School Dhaka",
    period: "2019 – 2021",
    note: "",
  },
  {
    degree: "O Levels",
    school: "Excel Academy Dhaka",
    period: "2016 – 2018",
    note: "",
  },
];

function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-slate-950">
      <div className="max-w-4xl mx-auto">
        {/* heading */}
        <div className="mb-12">
         
          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-white">
            My academic <span className="text-cyan-400">background</span>
          </h2>
          <div className="mt-5 h-1 w-20 rounded-full bg-cyan-400" />
        </div>

        {/* cards */}
        <div className="space-y-6">
          {education.map((item) => (
            <div
              key={item.degree}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-7 transition hover:border-cyan-400"
            >
              <p className="font-mono text-sm text-cyan-400">{item.period}</p>
              <h3 className="mt-1 text-xl md:text-2xl font-bold text-white">
                {item.degree}
              </h3>
              <p className="mt-2 text-slate-300">{item.school}</p>
              {item.note && (
                <p className="mt-1 text-sm text-slate-400">{item.note}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;