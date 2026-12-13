import type { PointerEvent, ReactNode } from 'react'

const motionQuery = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function tilt({ currentTarget: card, clientX, clientY, pointerType }: PointerEvent<HTMLElement>) {
  if (pointerType === 'touch' || !window.matchMedia(motionQuery).matches) return

  const { left, top, width, height } = card.getBoundingClientRect()
  const x = (clientX - left) / width - 0.5
  const y = (clientY - top) / height - 0.5
  // Limit the depth at the edges of wide cards so their text stays readable.
  card.style.setProperty('--tilt-x', `${-y * 7}deg`)
  card.style.setProperty('--tilt-y', `${x * Math.min(9, 4400 / width)}deg`)
}

function reset({ currentTarget: card }: PointerEvent<HTMLElement>) {
  card.style.removeProperty('--tilt-x')
  card.style.removeProperty('--tilt-y')
}

type DepthCardProps = {
  as?: 'div' | 'article' | 'figure'
  className?: string
  children: ReactNode
}

export function DepthCard({ as: Element = 'div', className = '', children }: DepthCardProps) {
  return (
    <Element
      className={`depth-card ${className}`}
      onPointerMove={tilt}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </Element>
  )
}
