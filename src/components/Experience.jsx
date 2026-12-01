import { useState } from "react";

const experiences = [
  {
    id: "01",
    company: "Quantigo AI",
    role: "Data Annotation Training",
    period: "Training",
    tags: ["Data Labeling", "Annotation Guidelines", "Data Quality", "AI / ML"],
    points: [
      "Completed training in data annotation and labeling for AI and machine learning applications.",
      "Learned to follow annotation guidelines while keeping labels consistent and accurate.",
      "Built an understanding of the data quality requirements behind AI tasks.",
      "Gained practical exposure to preparing labeled data for machine learning systems.",
    ],
  },
  {
    id: "02",
    company: "Gao TEK INC",
    role: "Email Marketing Intern",
    period: "Apr 2025 – Jul 2025",
    tags: ["Email Outreach", "Personalization", "Lead Generation", "Campaign Analysis"],
    points: [
      "Assisted with multiple email marketing campaigns for products and online meeting proposals.",
      "Monitored campaign execution, responses, and overall performance.",
      "Identified issues such as low personalization and ineffective email messaging.",
      "Helped troubleshoot campaign problems and supported successful campaign execution.",
    ],
  },
];

function Experience() {
  const [active, setActive] = useState(0);
  const current = experiences[active];

  return (
    <section id="experience" className="py-24 px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        {/* heading */}
        <div className="mb-14">
 
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Where I've learned by doing
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* LEFT: selector */}
          <div className="md:col-span-2 flex md:flex-col gap-3">
            {experiences.map((exp, i) => (
              <button
                key={exp.id}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={
                  "flex-1 md:flex-none text-left rounded-xl border-l-4 p-5 transition " +
                  (active === i
                    ? "border-cyan-400 bg-slate-900"
                    : "border-slate-800 hover:border-slate-600")
                }
              >
                <span
                  className={
                    "font-mono text-sm " +
                    (active === i ? "text-cyan-400" : "text-slate-600")
                  }
                >
                  {exp.id}
                </span>
                <span
                  className={
                    "block text-2xl md:text-3xl font-bold mt-1 " +
                    (active === i ? "text-white" : "text-slate-500")
                  }
                >
                  {exp.company}
                </span>
                <span className="block text-sm text-slate-400 mt-1">
                  {exp.period}
                </span>
              </button>
            ))}
          </div>

          {/* RIGHT: details */}
          <div
            key={current.id}
            className="md:col-span-3 rounded-2xl border border-slate-800 bg-slate-900 p-8"
          >
            <p className="font-mono text-sm text-cyan-400">{current.period}</p>
            <h3 className="text-2xl md:text-3xl font-bold text-white mt-1">
              {current.role}
            </h3>
            <p className="text-slate-400 mb-6">@ {current.company}</p>

            <ul className="space-y-4">
              {current.points.map((p) => (
                <li key={p} className="flex gap-3 text-slate-300 leading-7">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {current.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
