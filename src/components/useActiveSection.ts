import { useEffect, useState } from 'react'

export function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive(target.id)
        }
      },
      { rootMargin: '-45% 0px -55%' },
    )
    document.querySelectorAll('main section').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return active
}
