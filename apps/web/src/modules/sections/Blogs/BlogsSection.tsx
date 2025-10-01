type Blog = {
  id: string
  title: string
  excerpt: string
  imageUrl: string
  category: string
  date: string
  readMins: number
}

const sampleBlogs: Blog[] = [
  {
    id: '1',
    title: 'Why I love building with TypeScript',
    excerpt: 'Types unlock velocity and confidence…',
    imageUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80',
    category: 'Engineering',
    date: 'Mar 1',
    readMins: 3
  },
  {
    id: '2',
    title: 'Tailwind patterns for portfolio sites',
    excerpt: 'Utility-first styling that scales…',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80',
    category: 'Design',
    date: 'Mar 2',
    readMins: 2
  },
  {
    id: '3',
    title: 'From idea to shipped: a weekend project',
    excerpt: 'How I scope, build, and deliver…',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    category: 'Process',
    date: 'Mar 6',
    readMins: 4
  }
]

export function BlogsSection() {
  return (
    <section id="blogs" className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-sm text-slate-400 mb-6">Blogs</h3>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {sampleBlogs.map((b) => (
              <article
                key={b.id}
                className="group border border-white/10 rounded-xl overflow-hidden bg-white/5 backdrop-blur-sm hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(255,122,0,0.25)] hover:border-brand-accent/60 transition"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img src={b.imageUrl} alt={b.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition" />
                  <div className="absolute top-3 left-3 flex items-center gap-2 text-xs">
                    <span className="bg-black/70 text-white rounded-full px-2 py-1 border border-white/10">{b.date} • {b.readMins}m</span>
                    <span className="bg-brand-accent/90 text-black rounded-full px-2 py-1">{b.category}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-semibold mb-2 line-clamp-2">{b.title}</h4>
                  <p className="text-slate-300 text-sm mb-4 line-clamp-3">{b.excerpt}</p>
                  <a href="#" className="text-brand-accent text-sm">Read more →</a>
                </div>
              </article>
            ))}
            <div className="md:col-span-2 xl:col-span-3 flex justify-center pt-2">
              <a href="#" className="inline-flex items-center gap-2 rounded-full border border-brand-accent/60 px-5 py-2 text-sm text-brand-accent hover:bg-brand-accent hover:text-black transition">
                See more blogs
                <span>→</span>
              </a>
            </div>
          </div>
          <aside className="space-y-6">
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <h4 className="text-lg font-semibold mb-1">Let the posts come to you.</h4>
              <p className="text-slate-400 text-sm mb-4">Get new articles in your inbox.</p>
              <form className="flex gap-2">
                <input placeholder="Email" className="flex-1 rounded bg-black/40 border border-white/10 px-3 py-2 text-sm outline-none focus:border-brand-accent" />
                <button className="rounded bg-brand-accent text-black px-3 py-2 text-sm">Subscribe</button>
              </form>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <h4 className="text-lg font-semibold mb-4">Find me on my social media</h4>
              <div className="flex gap-3">
                <a aria-label="Instagram" href="https://instagram.com/your_handle" target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full border border-white/10 hover:border-brand-accent flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM18 6.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>
                </a>
                <a aria-label="LinkedIn" href="https://www.linkedin.com/in/your_handle" target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full border border-white/10 hover:border-brand-accent flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5.001 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM14.5 9c3.038 0 5.5 2.463 5.5 5.5V21h-4v-6.25c0-1.242-1.008-2.25-2.25-2.25S11.5 13.508 11.5 14.75V21h-4V9h4v1.47C12.1 9.54 13.26 9 14.5 9z"/></svg>
                </a>
                <a aria-label="WhatsApp" href="https://wa.me/0000000000" target="_blank" rel="noreferrer" className="w-11 h-11 rounded-full border border-white/10 hover:border-brand-accent flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M20.52 3.48A11.8 11.8 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.1.55 4.1 1.6 5.9L0 24l6.3-1.6A11.88 11.88 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.2-3.48-8.52zM12 22a9.9 9.9 0 0 1-5.06-1.39l-.36-.21-3.76.96.99-3.66-.24-.38A9.96 9.96 0 1 1 22 12c0 5.52-4.48 10-10 10zm5.29-7.2c-.29-.14-1.7-.83-1.96-.92-.26-.1-.45-.14-.64.14-.19.29-.74.92-.91 1.11-.17.19-.34.21-.63.07-.29-.14-1.21-.45-2.3-1.42-.85-.76-1.42-1.7-1.58-1.99-.17-.29-.02-.45.12-.59.12-.12.29-.34.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.54-.88-2.11-.23-.56-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.44s1.02 2.83 1.16 3.03c.14.19 2.02 3.08 4.89 4.31.68.29 1.21.46 1.62.59.68.22 1.3.19 1.79.12.55-.08 1.7-.69 1.94-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33z"/></svg>
                </a>
                <a aria-label="Email" href="mailto:you@example.com" className="w-11 h-11 rounded-full border border-white/10 hover:border-brand-accent flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5zm2 0v.2l8 5.3 8-5.3V5H4zm16 14V8.3l-7.4 4.9a2 2 0 0 1-2.2 0L3 8.3V19h17z"/></svg>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

