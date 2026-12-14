import { useEffect, useRef, useState } from 'react'

// A custom React hook: returns a `ref` to attach to an element, and
// `visible`, which turns true the first time the element scrolls into view.
// IntersectionObserver is a browser API that tells us when that happens,
// much cheaper than listening to every scroll event.
export function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect() // only animate once
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect() // cleanup when the component unmounts
  }, [])

  return [ref, visible]
}
