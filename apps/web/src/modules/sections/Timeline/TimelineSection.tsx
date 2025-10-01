import { useState } from 'react'

type Slide = { school: string; level: string }

const slides: Slide[] = [
  { school: 'RWANDA CODING ACADEMY (GRADUATED 2025)', level: 'Advanced Level' },
  { school: 'LYCEE NOTRE DAME DE CITEAUX (GRADUATED 2022)', level: 'O Level' },
  { school: 'KEYSTONE SCHOOL (GRADUATED 2018)', level: 'Upper Primary' },
  { school: 'LA PROMISE SCHOOL (2016)', level: 'Primary & Nursery' }
]

export function TimelineSection() {
  const [index, setIndex] = useState(0)

  const go = (dir: -1 | 1) => {
    setIndex(i => (i + dir + slides.length) % slides.length)
  }

  return (
    <section id="timeline" className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-sm text-slate-400 mb-6">Educational Background</h3>
        <div className="rounded-2xl border border-brand-accent/60 p-10 min-h-[260px] flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl md:text-3xl mb-6 uppercase tracking-wide">{slides[index].school}</div>
            <div className="text-slate-300">{slides[index].level}</div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-center gap-4">
          <button onClick={() => go(1)} className="text-brand-accent text-sm">←</button>
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <span key={i} className={`w-2 h-2 rounded-full ${i === index ? 'bg-brand-accent' : 'bg-white/20'}`} />
            ))}
          </div>
          <button onClick={() => go(-1)} className="text-brand-accent text-sm">→</button>
        </div>
      </div>
    </section>
  )
}

