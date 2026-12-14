import { useReveal } from '../hooks/useReveal'

// Wrap anything in <Reveal> to make it fade and slide up when scrolled to.
// `delay` (in ms) staggers items in a list.
export default function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }) {
  const [ref, visible] = useReveal()
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
