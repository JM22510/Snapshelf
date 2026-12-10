import fs from 'node:fs/promises'
import path from 'node:path'
import exifr from 'exifr'
import { uploadsDir } from '../config/path.ts'
import * as photoModel from '../models/photo.models.ts'
import type { Photo, PhotoView } from '../types/photo.ts'

type UploadedFile = { path: string; filename: string; originalname: string }

// Best guess of when the photo was taken: EXIF date, then the file's own date, then now
async function findTakenAt(filePath: string, lastModified: number | null): Promise<Date> {
  try {
    const exif = await exifr.parse(filePath, ['DateTimeOriginal'])
    if (exif?.DateTimeOriginal instanceof Date) return exif.DateTimeOriginal
  } catch {
    // no readable EXIF data: fall through
  }
  return lastModified ? new Date(lastModified) : new Date()
}

export async function addPhoto(file: UploadedFile, lastModified: number | null): Promise<Photo> {
  const takenAt = await findTakenAt(file.path, lastModified)
  try {
    return await photoModel.insertPhoto({
      filename: file.filename,
      originalName: file.originalname,
      takenAt,
    })
  } catch (error) {
    await fs.unlink(file.path).catch(() => {}) // don't leave an orphan file behind
    throw error
  }
}

export function listPhotos(view: PhotoView) {
  return photoModel.findPhotos(view)
}

export function setFavorite(id: string, isFavorite: boolean) {
  return photoModel.updateFavorite(id, isFavorite)
}

export function moveToTrash(id: string) {
  return photoModel.updateDeletedAt(id, new Date())
}

export function restore(id: string) {
  return photoModel.updateDeletedAt(id, null)
}

export async function deleteForever(id: string): Promise<boolean> {
  const filename = await photoModel.removeTrashedPhoto(id)
  if (!filename) return false
  await fs.unlink(path.join(uploadsDir, filename)).catch(() => {})
  return true
}

// Where the file is on disk, and the name the user should get when downloading
export async function getDownload(id: string) {
  const photo = await photoModel.findPhoto(id)
  if (!photo) return null
  return { filePath: path.join(uploadsDir, photo.filename), name: photo.originalName }
}