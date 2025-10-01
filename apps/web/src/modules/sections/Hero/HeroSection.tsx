export function HeroSection() {
  return (
    <section id="hero" className="min-h-screen bg-brand-bg text-brand-text">
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex justify-between text-sm text-brand-accent/80">
          <span>
            <span className="text-brand-accent">Yo Fam!</span> Faith here
          </span>
          <a href="#subscribe" className="hover:underline flex items-center gap-1">
            Subscribe to my newsletter →
          </a>
        </div>
        <div className="mt-16 transition-transform duration-500 hover:scale-[1.01]">
          <h2 className="text-2xl md:text-3xl tracking-wide mb-6">
            WEBSITES, APPLICATIONS & LOTS MORE
          </h2>
          <div className="leading-none">
            <div className="text-outline text-6xl md:text-[140px] font-extrabold">DESIGNED &</div>
            <div className="text-outline text-6xl md:text-[140px] font-extrabold mt-6">DELIVERED</div>
          </div>
        </div>
      </div>
    </section>
  )
}

