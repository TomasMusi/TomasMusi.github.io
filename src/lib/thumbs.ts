import { gallery, type Photo } from '../content'

// Every gallery photo has a "-sm" and a smaller "-xs" thumbnail (scripts/gallery-thumbs.sh), so small
// renderings don't download 1280px images. Widths in px, per tile shape.
export type Shape = 'regular' | 'tall' | 'wide'
const SM_SIZE: Record<Shape, [number, number]> = { regular: [720, 480], tall: [480, 720], wide: [1280, 600] }
const XS_WIDTH: Record<Shape, number> = { regular: 480, tall: 360, wide: 760 }

export const shapeOf = (p: Photo): Shape => (p.tall ? 'tall' : p.wide ? 'wide' : 'regular')

// Real [width, height] of the "-sm" file.
export const smSize = (p: Photo) => p.sm ?? SM_SIZE[shapeOf(p)]

export const thumbSrcSet = (p: Photo) => `/media/${p.src}-xs.webp ${XS_WIDTH[shapeOf(p)]}w, /media/${p.src}-sm.webp ${smSize(p)[0]}w`

export const galleryPhoto = (src: string) => gallery.find((p) => p.src === src)

// Every photo also exists as .avif (scripts/avif.sh). Used for the <source type="image/avif"> of a
// <picture>, whose <img> keeps the .webp as the fallback for browsers without AVIF support.
export const avif = (srcOrSrcSet: string) => srcOrSrcSet.replaceAll('.webp', '.avif')
