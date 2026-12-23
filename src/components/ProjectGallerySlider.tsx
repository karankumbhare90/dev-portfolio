'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export interface GalleryImageItem {
  url: string
  alt: string
}

export function ProjectGallerySlider({ images }: { images: GalleryImageItem[] }) {
  const [index, setIndex] = useState(0)

  if (images.length === 0) return null

  if (images.length === 1) {
    return (
      <div className="w-full overflow-hidden rounded-xl border border-border bg-card">
        <Image
          src={images[0].url}
          alt={images[0].alt}
          width={1200}
          height={675}
          className="h-auto w-full object-cover"
          priority
        />
      </div>
    )
  }

  const current = images[index] ?? images[0]
  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1))
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1))

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-card">
      <Image
        src={current.url}
        alt={current.alt}
        width={1200}
        height={675}
        className="h-auto w-full object-cover"
        priority
      />
      <button
        type="button"
        onClick={prev}
        aria-label="Previous image"
        className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-ink shadow-sm hover:bg-card"
      >
        <ChevronLeft size={20} strokeWidth={1.8} />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next image"
        className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-ink shadow-sm hover:bg-card"
      >
        <ChevronRight size={20} strokeWidth={1.8} />
      </button>
      <div className="flex items-center justify-center gap-2 border-t border-border bg-card py-2.5">
        {images.map((_, i) => (
          <button
            key={`dot-${i}`}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2 w-2 rounded-full transition-colors ${
              i === index ? 'bg-accent' : 'bg-border-strong'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
