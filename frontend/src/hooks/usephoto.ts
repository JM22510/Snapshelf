import { useEffect, useState } from 'react'
import * as api from '../api/photos.ts'
import type { Photo, PhotoView } from '../types/photo.ts'

function messageOf(error: unknown) {
    return error instanceof Error ? error.message : 'Something went wrong.'
}

export function usePhotos(view: PhotoView) {
    const [photos, setPhotos] = useState<Photo[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [refreshCount, setRefreshCount] = useState(0) // change it to reload the list

    useEffect(() => {
        let ignore = false // if the screen changed before the answer arrived, drop the answer
        api
        .getPhotos(view)
        .then((data) => {
            if (!ignore) setPhotos(data)
        })
        .catch((e: unknown) => {
            if (!ignore) setError(messageOf(e))
        })
        .finally(() => {
            if (!ignore) setLoading(false)
        })
        return () => {
        ignore = true
        }
    }, [view, refreshCount])

    // Do something on the server, then reload the list so the screen matches
    async function run(action: () => Promise<unknown>) {
        setError(null)
        try {
        await action()
        } catch (e) {
        setError(messageOf(e))
        }
        setRefreshCount((count) => count + 1)
    }

    return {
        photos,
        loading,
        error,
        upload: (files: File[]) =>
        run(async () => {
            for (const file of files) await api.uploadPhoto(file)
        }),
        toggleFavorite: (photo: Photo) => run(() => api.setFavorite(photo.id, !photo.isFavorite)),
        trash: (photo: Photo) => run(() => api.moveToTrash(photo.id)),
        restore: (photo: Photo) => run(() => api.restorePhoto(photo.id)),
        removeForever: (photo: Photo) => run(() => api.deleteForever(photo.id)),
    }
}