import { useState } from 'react'
import { photoSrc } from '../../api/photos.ts'
import type { Photo } from '../../types/photo.ts'

type Props = { photo: Photo; onOpen: () => void }

export default function PhotoTile({ photo, onOpen }: Props) {
    const [loaded, setLoaded] = useState(false)

    return (
        <button
        type="button"
        onClick={onOpen}
        className="group size-full overflow-hidden rounded-md bg-white/10 transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-accent"
        >
        <img
            src={photoSrc(photo)}
            alt={photo.originalName}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className={`size-full object-cover transition duration-300 ease-out motion-reduce:transition-none group-hover:scale-105 ${
            loaded ? 'opacity-100' : 'opacity-0'
            }`}
        />
        </button>
    )
}