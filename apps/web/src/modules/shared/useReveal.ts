import { useEffect } from 'react'

export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal')) as HTMLElement[]
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting)),
      { threshold: 0.2 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

