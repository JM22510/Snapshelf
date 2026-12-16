import type { Photo, PhotoView } from "../types/photo";
import { API_URL, request } from "./client";

// The server sends the full address of the image
export function photoSrc(photo: Photo) {
    return photo.url
}

export function getPhotos(view: PhotoView) {
    return request<Photo[]>(`/api/photos?view=${view}`)
}

export function uploadPhoto(file: File) {
    const form = new FormData()
    form.append('lastModified', String(file.lastModified))
    form.append('photo', file) // must match upload.single('photo') on the server

    return request<Photo>('/api/photos', { method: 'POST', body: form })
}

export function setFavorite(id: string, isFavorite: boolean) {
    return request<Photo>(`/api/photos/${id}/favorite`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isFavorite }),
    })
}

export function moveToTrash(id: string) {
    return request<Photo>(`/api/photos/${id}`, { method: 'DELETE' })
}

export function restorePhoto(id: string) {
    return request<Photo>(`/api/photos/${id}/restore`, { method: 'PATCH' })
}

export function deleteForever(id: string) {
    return request<{ ok: boolean }>(`/api/photos/${id}/permanent`, { method: 'DELETE' })
}

// A plain link to this address makes the browser save the original file
export function downloadUrl(photo: Photo) {
    return `${API_URL}/api/photos/${photo.id}/download`
}