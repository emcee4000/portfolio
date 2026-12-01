function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-6 w-6 fill-none stroke-current"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.83v1.57h.06c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.78 2.66 4.78 6.12v5.88h-4v-5.2c0-1.24-.02-2.83-1.73-2.83-1.73 0-2 1.35-2 2.74v5.29h-4V9.75Z" />
    </svg>
  );
}

const contacts = [
  {
  title: "Email",
  detail: "tahmidkarim69@gmail.com",
  href: "https://mail.google.com/mail/?view=cm&fs=1&to=tahmidkarim69@gmail.com",
  icon: <MailIcon />,
  external: true,
},
  {
    title: "LinkedIn",
    detail: "Connect with me",
    href: "https://www.linkedin.com/in/tahmid-karim-1a67b5287",
    icon: <LinkedinIcon />,
    external: true,
  },
];

function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-slate-900">
      <div className="max-w-3xl mx-auto text-center">
        {/* heading */}
        
        <h2 className="mt-5 text-4xl md:text-5xl font-bold text-white">
          Let's <span className="text-cyan-400">connect</span>
        </h2>
        <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-cyan-400" />

        <p className="mt-6 mb-10 text-slate-400">
          Feel free to reach out if you would like to connect, talk about
          machine learning and data science, or discuss a project.
        </p>

        {/* cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {contacts.map((c) => (
            <a
              key={c.title}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              className="group rounded-2xl border border-slate-800 bg-slate-950 p-7 transition hover:-translate-y-1 hover:border-cyan-400"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-cyan-400 transition group-hover:bg-cyan-400 group-hover:text-slate-950">
                {c.icon}
              </div>
              <h3 className="text-xl font-bold text-white">{c.title}</h3>
              <p className="mt-1 break-all text-sm text-slate-400">{c.detail}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
