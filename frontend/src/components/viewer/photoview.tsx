import { ChevronLeft, ChevronRight, Download, Heart, RotateCcw, Trash2, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { downloadUrl, photoSrc } from '../../api/photos.ts'
import type { Photo, PhotoView } from '../../types/photo.ts'

type Props = {
    photo: Photo
    view: PhotoView
    onClose: () => void
    onPrev?: () => void
    onNext?: () => void
    onFavorite: () => void
    onTrash: () => void
    onRestore: () => void
    onDeleteForever: () => void
}

const iconButton = 'flex size-11 items-center justify-center rounded-full transition-colors duration-200 hover:bg-white/15 active:bg-white/25'
const arrowButton = `${iconButton} absolute bg-black/40`

export default function PhotoViewer({
    photo, view, onClose, onPrev, onNext, onFavorite, onTrash, onRestore, onDeleteForever,
}: Props) {
    const touchStartX = useRef<number | null>(null)

  // Keyboard: Esc closes, arrow keys move between photos
    useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
        if (event.key === 'Escape') onClose()
        if (event.key === 'ArrowLeft') onPrev?.()
        if (event.key === 'ArrowRight') onNext?.()
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [onClose, onPrev, onNext])

    // Stop the page behind the viewer from scrolling while it is open
    useEffect(() => {
        const previous = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
        document.body.style.overflow = previous
        }
    }, [])

    const takenOn = new Date(photo.takenAt).toLocaleDateString('en-US', { dateStyle: 'long' })

    return (
        <div
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
        className="fixed inset-0 z-50 flex flex-col bg-black pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] motion-safe:animate-fade-in"
        >
        <div className="flex items-center justify-between p-3">
            <button type="button" onClick={onClose} aria-label="Close" className={iconButton}>
            <X size={22} />
            </button>
            <div className="flex gap-1">
            <a href={downloadUrl(photo)} aria-label="Download original" className={iconButton}>
                <Download size={22} />
            </a>
            {view === 'trash' ? (
                <>
                <button type="button" onClick={onRestore} aria-label="Restore" className={iconButton}>
                    <RotateCcw size={22} />
                </button>
                <button
                    type="button"
                    aria-label="Delete forever"
                    className={iconButton}
                    onClick={() => {
                    if (window.confirm('Delete this photo forever? This cannot be undone.')) onDeleteForever()
                    }}
                >
                    <Trash2 size={22} />
                </button>
                </>
            ) : (
                <>
                <button
                    type="button"
                    onClick={onFavorite}
                    aria-label={photo.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    className={iconButton}
                >
                    <Heart size={22} fill={photo.isFavorite ? 'currentColor' : 'none'} />
                </button>
                <button type="button" onClick={onTrash} aria-label="Move to Recently deleted" className={iconButton}>
                    <Trash2 size={22} />
                </button>
                </>
            )}
            </div>
        </div>

        {/* Swipe left or right on a touch screen to change photo */}
        <div
            className="relative flex min-h-0 flex-1 items-center justify-center sm:px-14"
            onTouchStart={(event) => {
            touchStartX.current = event.touches.item(0)?.clientX ?? null
            }}
            onTouchEnd={(event) => {
            const startX = touchStartX.current
            const endX = event.changedTouches.item(0)?.clientX
            touchStartX.current = null
            if (startX === null || endX === undefined) return
            if (endX - startX > 60) onPrev?.()
            if (endX - startX < -60) onNext?.()
            }}
        >
            <img
                key={photo.id}
                src={photoSrc(photo)}
                alt={photo.originalName}
                className="max-h-full max-w-full object-contain motion-safe:animate-fade-in"
            />
            {onPrev && (
            <button type="button" onClick={onPrev} aria-label="Previous photo" className={`${arrowButton} left-2`}>
                <ChevronLeft size={26} />
            </button>
            )}
            {onNext && (
            <button type="button" onClick={onNext} aria-label="Next photo" className={`${arrowButton} right-2`}>
                <ChevronRight size={26} />
            </button>
            )}
        </div>

        <p className="truncate p-4 text-center text-sm opacity-75">
            {photo.originalName} · {takenOn}
        </p>
        </div>
    )
}