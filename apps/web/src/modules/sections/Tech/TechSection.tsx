type Tech = { name: string; slug: string }

const techs: Tech[] = [
  { name: 'Next.js', slug: 'nextdotjs' },
  { name: 'Express', slug: 'express' },
  { name: 'Python', slug: 'python' },
  { name: 'Java', slug: 'java' },
  { name: 'C/C++', slug: 'cplusplus' },
  { name: 'HTML5', slug: 'html5' },
  { name: 'JavaScript', slug: 'javascript' },
  { name: 'Django', slug: 'django' },
  { name: 'MySQL', slug: 'mysql' },
  { name: 'Node.js', slug: 'nodedotjs' },
  { name: 'Spring Boot', slug: 'springboot' },
  { name: 'React', slug: 'react' },
  { name: 'CSS3', slug: 'css3' },
  { name: 'Tailwind', slug: 'tailwindcss' },
  { name: 'PostgreSQL', slug: 'postgresql' },
  { name: 'MongoDB', slug: 'mongodb' },
  { name: 'Prisma', slug: 'prisma' },
  { name: 'Wireshark', slug: 'wireshark' },
  { name: 'Kali Linux', slug: 'kalilinux' },
  { name: 'Cisco', slug: 'cisco' },
  { name: 'TypeScript', slug: 'typescript' },
  { name: 'GitHub', slug: 'github' },
]

export function TechSection() {
  const renderIcon = (slug: string, name: string) => {
    if (slug === 'java') {
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
          <path d="M8.1 18.6c-2.7 1.6.6 2 2.1 1.8.9-.1 1.7-.3 2.4-.7.5.3 1.2.5 2 .6-3.8 1.8-8.6.3-6.5-1.7zM7.7 16.1c-2.9 1.1.7 2.4 3.2 1.8-.4-.2-.8-.5-1.2-.8-.5-.4-.9-.7-1.1-1zM13.7 19.2c2.2-.5 4-1.7 3.7-3-.3-1.2-2.3-1.6-2.3-1.6s.6.4.9.8c1.1 1.4-.4 2.5-2.3 3.1-.1.2 0 .5 0 .7zM12.7 13.7c.5.6-1.3 1.2-2.3 1.1 0 0 .3-.1.6-.3.3-.2.5-.5.5-.8 0-.3-.2-.6-.5-.9-.7-.6-1.8-1-1.8-2.2 0-1 1.3-1.8 2.9-1.8-1 .7-1.7 1.6-.8 2.6.7.8 2 .9 2.6 2.3-.5.1-.9.1-1.2 0zM15.6 5.1c.7 1.7-2.5 2.2-3.3 1.6.2-.2.4-.5.4-.8 0-.4-.3-.7-.7-1 1.1-.1 3.1.1 3.6.2zM10.8 22c-3.2.2-5.4-1-5.4-1s.3.3.9.6c2.1 1.1 6.6 1.2 9.6-.1-.8 0-1.5-.2-2.1-.5-.8.2-1.8.3-3 .4z"/>
        </svg>
      )
    }
    if (slug === 'css3') {
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
          <path d="M1.5 0h21L20 21.5l-8 2.5-8-2.5L1.5 0zm16 6H8l.2 2h8.9l-.6 6.5-4.9 1.5-4.9-1.5-.3-3h2.4l.1 1.5 2.7.8 2.7-.8.2-2.7H6.1L5.7 4.5h12.1L17.5 6z"/>
        </svg>
      )
    }
    return <img src={`https://cdn.simpleicons.org/${slug}/ffffff`} alt={name} className="w-6 h-6" />
  }
  return (
    <section id="tech" className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[60px_1fr] gap-6">
        <div className="hidden md:flex flex-col items-center gap-4">
          {['⚙️','💡','🔧','📦'].map((i, idx) => (
            <span key={idx} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              {i}
            </span>
          ))}
        </div>
        <div>
          <h3 className="text-sm text-slate-400 mb-6">Tech</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {techs.map(({ name, slug }) => (
              <div
                key={name}
                className="group h-28 rounded-xl bg-white/5 flex flex-col items-center justify-center gap-2 hover:-translate-y-0.5 transition hover:shadow-[0_10px_40px_-10px_rgba(255,122,0,0.25)]"
              >
                <div className="w-10 h-10 rounded-full bg-black/30 flex items-center justify-center">
                  {renderIcon(slug, name)}
                </div>
                <span className="text-slate-200 text-sm">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

