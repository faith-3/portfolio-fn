export function SecondSection() {
  return (
    <section id="about" className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[84px_1fr] gap-10">
        <div className="hidden md:flex items-start">
          <div className="w-[64px] rounded-full bg-white/5 border border-white/10 px-0 py-4 flex flex-col items-center gap-4 sticky top-24">
            {['ℹ️','👥','🧰','🎯','✉️','📡'].map((i, idx) => (
              <button key={idx} className="w-10 h-10 rounded-full bg-black/30 border border-white/10 hover:border-brand-accent flex items-center justify-center text-lg transition hover:-translate-y-0.5">
                <span aria-hidden>{i}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm text-slate-400 mb-6">About me</h3>
          <div className="space-y-6 max-w-3xl text-[15px] leading-7 text-slate-200">
            <p>
              Hi, I'm Imbabazi Faith, a passionate learner, aspiring software developer, and community‑driven individual.
            </p>
            <p>
              I have a strong foundation in software development, databases, backend systems, and frontend design. Beyond technical skills, I value teamwork, adaptability, and leadership—qualities that shape both my personal growth and community involvement.
            </p>
            <p>
              What excites me most about tech is its ability to solve real problems and connect people. I'm especially drawn to building systems that bridge gaps between communities, promote fairness, and improve daily life.
            </p>
            <p>
              I'm always open to meaningful conversations.
            </p>
          </div>
          <div className="mt-8">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-brand-accent/70 text-brand-accent px-6 py-3 text-sm hover:bg-brand-accent hover:text-black transition">
              Let’s chat!
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

