import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

const images = [
  { src: '/images/vrindavan-inspired.png', alt: 'Illustrative heritage courtyard inspired by north Indian architecture' },
  { src: '/images/room-inspired.png', alt: 'Illustrative guest room interior' },
]
export function GalleryGrid() {
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (selected !== null && !dialog.current?.open) dialog.current?.showModal(); if (selected === null && dialog.current?.open) dialog.current.close() }, [selected])
  return <><div className="gallery-grid">{images.map((image, index) => <figure key={image.src}><button className="gallery-button" onClick={() => setSelected(index)} aria-label={`View larger: ${image.alt}`}><img src={image.src} alt={image.alt} /><span>VIEW IMAGE ↗</span></button><figcaption>Illustrative image · not a photograph of the property</figcaption></figure>)}</div><dialog ref={dialog} className="lightbox" onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) setSelected(null) }} aria-label="Gallery image"><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image"><X /></button>{selected !== null && <figure><img src={images[selected].src} alt={images[selected].alt} /><figcaption>Illustrative image · not a photograph of the property</figcaption></figure>}</dialog></>
}
