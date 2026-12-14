import { supabase } from '../config/supabase.ts'
import type { Photo, PhotoView } from '../types/photo.ts'
import { publicUrl } from '../storage/photostorage.ts'

// One row exactly as it looks in the database (snake_case)
type PhotoRow = {
  id: string
  filename: string
  original_name: string
  taken_at: string
  uploaded_at: string
  is_favorite: boolean
  deleted_at: string | null
}

// Convert a database row into the shape the client receives (camelCase)
function toPhoto(row: PhotoRow): Photo {
  return {
    id: row.id,
    filename: row.filename,
    originalName: row.original_name,
    url: publicUrl(row.filename), 
    takenAt: row.taken_at,
    uploadedAt: row.uploaded_at,
    isFavorite: row.is_favorite,
    deletedAt: row.deleted_at,
  }
}

export async function findPhotos(view: PhotoView): Promise<Photo[]> {
  let query = supabase.from('photos').select('*')

  if (view === 'trash') {
    query = query.not('deleted_at', 'is', null)
  } else {
    query = query.is('deleted_at', null)
  }
  if (view === 'favorites') {
    query = query.eq('is_favorite', true)
  }

  const { data, error } = await query.order('taken_at', { ascending: false })
  if (error) throw error
  return (data as PhotoRow[]).map(toPhoto)
}

export async function insertPhoto(input: {
  filename: string
  originalName: string
  takenAt: Date
}): Promise<Photo> {
  const { data, error } = await supabase
    .from('photos')
    .insert({
      filename: input.filename,
      original_name: input.originalName,
      taken_at: input.takenAt.toISOString(),
    })
    .select()
    .single()
  if (error) throw error
  return toPhoto(data as PhotoRow)
}

async function update(
  id: string,
  changes: Partial<Pick<PhotoRow, 'is_favorite' | 'deleted_at'>>,
): Promise<Photo | null> {
  const { data, error } = await supabase
    .from('photos')
    .update(changes)
    .eq('id', id)
    .select()
    .maybeSingle()
  if (error) throw error
  return data ? toPhoto(data as PhotoRow) : null
}

export function updateFavorite(id: string, isFavorite: boolean) {
  return update(id, { is_favorite: isFavorite })
}

export async function findPhoto(id: string): Promise<Photo | null> {
  const { data, error } = await supabase.from('photos').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  return data ? toPhoto(data as PhotoRow) : null
}

export function updateDeletedAt(id: string, deletedAt: Date | null) {
  return update(id, { deleted_at: deletedAt ? deletedAt.toISOString() : null })
}

// Only photos already in "Recently deleted" can be removed for good.
// Returns the file name so the service can delete the file too.
export async function removeTrashedPhoto(id: string): Promise<string | null> {
  const { data, error } = await supabase
    .from('photos')
    .delete()
    .eq('id', id)
    .not('deleted_at', 'is', null)
    .select('filename')
    .maybeSingle()
  if (error) throw error
  return data ? (data as { filename: string }).filename : null
}