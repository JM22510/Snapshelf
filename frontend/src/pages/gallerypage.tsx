import { useState } from 'react'
import DateGroup from '../components/gallery/dategroup.tsx'
import UploadButton from '../components/upload/uploadbutton.tsx'
import PhotoViewer from '../components/viewer/photoview.tsx'
import { usePhotos } from '../hooks/usephoto.ts'
import type { PhotoView } from '../types/photo.ts'
import { groupByDate } from '../utils/groupbydate.ts'

const titles: Record<PhotoView, string> = {
    all: 'Photos',
    favorites: 'Favorites',
    trash: 'Recently deleted',
}

const emptyText: Record<PhotoView, string> = {
    all: 'No photos yet. Press Upload to add your first one.',
    favorites: 'No favorites yet. Open a photo and tap the heart.',
    trash: 'Nothing here. Deleted photos wait here until you remove them for good.',
}

export default function GalleryPage({ view }: { view: PhotoView }) {
    const { photos, loading, error, upload, toggleFavorite, trash, restore, removeForever } = usePhotos(view)
    const [openId, setOpenId] = useState<string | null>(null)

    const groups = groupByDate(photos)
    const openIndex = photos.findIndex((photo) => photo.id === openId)
    const openPhoto = openIndex >= 0 ? photos[openIndex] : undefined

    return (
        <>
        <div className="flex flex-wrap items-center gap-4">
            <h1 className="text-2xl font-bold sm:text-3xl">{titles[view]}</h1>
            {view === 'all' && (
            <div className="ml-auto">
                <UploadButton onFiles={upload} />
            </div>
            )}
        </div>

        {error && (
            <p role="alert" className="mt-4 rounded-lg bg-red-500/20 px-4 py-3 text-sm">
            {error}
            </p>
        )}
        {loading && <p className="mt-8 opacity-75">Loading…</p>}
        {!loading && photos.length === 0 && <p className="mt-8 opacity-75">{emptyText[view]}</p>}

        {groups.map((group) => (
            <DateGroup key={group.key} group={group} onOpen={(photo) => setOpenId(photo.id)} />
        ))}

        {openPhoto && (
            <PhotoViewer
            photo={openPhoto}
            view={view}
            onClose={() => setOpenId(null)}
            onPrev={openIndex > 0 ? () => setOpenId(photos[openIndex - 1]?.id ?? null) : undefined}
            onNext={openIndex < photos.length - 1 ? () => setOpenId(photos[openIndex + 1]?.id ?? null) : undefined}
            onFavorite={() => toggleFavorite(openPhoto)}
            onTrash={() => trash(openPhoto)}
            onRestore={() => restore(openPhoto)}
            onDeleteForever={() => removeForever(openPhoto)}
            />
        )}
        </>
    )
}