import type { PhotoGroup } from '../../utils/groupbydate.ts'
import type { Photo } from '../../types/photo.ts'
import Reveal from '../ui/reveal.tsx'
import PhotoTile from './phototiles.tsx'

type Props = { group: PhotoGroup; onOpen: (photo: Photo) => void }

export default function DateGroup({ group, onOpen }: Props) {
    return (
        <section className="mt-7">
        <Reveal>
            <h2 className="mb-3 text-base font-semibold">{group.label}</h2>
        </Reveal>
        <div className="grid grid-cols-3 gap-0.5 sm:grid-cols-[repeat(auto-fill,minmax(160px,1fr))] sm:gap-1.5">
            {group.photos.map((photo, index) => (
            // the small delay makes a row of tiles appear one after another
            <Reveal key={photo.id} className="aspect-square" delay={(index % 4) * 60}>
                <PhotoTile photo={photo} onOpen={() => onOpen(photo)} />
            </Reveal>
            ))}
        </div>
        </section>
    )
}