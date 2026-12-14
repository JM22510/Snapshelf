import { randomUUID } from 'node:crypto'
import exifr from 'exifr'
import * as photoModel from '../models/photo.models.ts'
import * as photoStorage from '../storage/photostorage.ts'
import type { Photo, PhotoView } from '../types/photo.ts'

type UploadedFile = { buffer: Buffer; originalname: string; mimetype: string }

// We choose the file name's ending from the file type, never from what the user sent
const extensions: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
}

// Best guess of when the photo was taken: EXIF date, then the file's own date, then now
async function findTakenAt(data: Buffer, lastModified: number | null): Promise<Date> {
  try {
    const exif = await exifr.parse(data, ['DateTimeOriginal'])
    if (exif?.DateTimeOriginal instanceof Date) return exif.DateTimeOriginal
  } catch {
    // no readable EXIF data: fall through
  }
  return lastModified ? new Date(lastModified) : new Date()
}

export async function addPhoto(file: UploadedFile, lastModified: number | null): Promise<Photo> {
  const takenAt = await findTakenAt(file.buffer, lastModified)
  const filename = randomUUID() + (extensions[file.mimetype] ?? '')

  await photoStorage.uploadFile(filename, file.buffer, file.mimetype)
  try {
    return await photoModel.insertPhoto({ filename, originalName: file.originalname, takenAt })
  } catch (error) {
    await photoStorage.deleteFile(filename).catch(() => {}) // don't leave an orphan file behind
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
  await photoStorage.deleteFile(filename).catch((error) => {
    console.error('Could not delete the file from storage:', filename, error)
  })
  return true
}

// The address the browser is sent to, so it saves the original file under its original name
export async function getDownloadUrl(id: string): Promise<string | null> {
  const photo = await photoModel.findPhoto(id)
  if (!photo) return null
  return photoStorage.downloadUrl(photo.filename, photo.originalName)
}