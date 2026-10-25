function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 pt-20"
    >
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side - Text */}
        <div className="text-center md:text-left">

          <p className="text-cyan-400 text-lg mb-4">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl text-white-300 font-bold mb-6">
            Tahmid Karim
          </h1>

          <h2 className="text-2xl md:text-3xl text-slate-300 mb-6">
            Computer Science Student | ML & Data Science Enthusiast
          </h2>

          <p className="text-slate-400 max-w-2xl mb-8 text-lg leading-8">
            "CSE student passionate about ML research and data science,
            learning by building and asking why things work."
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">

            <a
  href="#projects"
  className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg font-semibold border-2 border-white hover:border-yellow-300 transition"
>
  View My Projects
</a>

            <a
              href="#contact"
              className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg font-semibold border-2 border-white hover:border-yellow-300 transition"
            >
              Contact Me
            </a>

          </div>

        </div>

        {/* Right Side - Profile Picture */}
        <div className="flex justify-center md:justify-end">

          <div className="relative w-72 h-72 md:w-96 md:h-100 overflow-hidden rounded-full">

            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-2xl"></div>

            {/* Profile Image */}
            <img
              src="/profile.jpg"
              alt="Tahmid Karim"
              className="relative w-full h-full object-cover object center"
            />

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;