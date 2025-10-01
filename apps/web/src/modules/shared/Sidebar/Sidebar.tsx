import { useEffect, useState } from 'react'
import clsx from 'classnames'

const navItems = [
  { id: 'hero', label: 'Home', icon: '🏠' },
  { id: 'about', label: 'About', icon: 'ℹ️' },
  { id: 'tech', label: 'Tech', icon: '🛠️' },
  { id: 'timeline', label: 'My timeline', icon: '🗓️' },
  { id: 'works', label: 'Works', icon: '🖼️' },
  { id: 'blogs', label: 'Blogs', icon: '✍️' },
  { id: 'contact', label: 'Contact', icon: '✉️' }
]

export function Sidebar() {
  const [currentSection, setCurrentSection] = useState<string>('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setCurrentSection(entry.target.id)
          }
        })
      },
      { rootMargin: '0px 0px -60% 0px', threshold: 0.25 }
    )

    navItems.forEach(item => {
      const el = document.getElementById(item.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const isHero = currentSection === 'hero'

  return (
    <aside className="sticky top-0 h-screen w-24 md:w-72 shrink-0 bg-black text-white p-4">
      <div className="flex items-center gap-3 mb-8">
        <img src="https://i.pravatar.cc/64" alt="avatar" className="w-10 h-10 rounded-full" />
        <div className="hidden md:block">
          <div className="text-sm text-slate-200">IMBABAZI Faith</div>
        </div>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map(item => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={clsx(
              'flex items-center gap-3 rounded px-3 py-2 hover:bg-white/10 transition',
              currentSection === item.id && 'bg-white/10'
            )}
          >
            <span className="text-xl" aria-hidden>
              {item.icon}
            </span>
            <span className={clsx('hidden md:inline', isHero ? 'opacity-100' : 'opacity-0')}>
              {item.label}
            </span>
          </a>
        ))}
      </nav>
    </aside>
  )
}

