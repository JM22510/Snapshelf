export type Photo = {
    id: string
    filename: string
    originalName: string
    url: string
    takenAt: string
    uploadedAt: string
    isFavorite: boolean
    deletedAt: string | null
}

export type PhotoView = 'all' | 'favorites' | 'trash'