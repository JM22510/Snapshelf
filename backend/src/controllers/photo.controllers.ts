import type { Request, Response } from 'express'
import * as photoService from '../services/photo.services.ts'
import type { Photo, PhotoView } from '../types/photo.ts'

const views: PhotoView[] = ['all', 'favorites', 'trash']

function sendPhoto(res: Response, photo: Photo | null) {
  if (!photo) {
    res.status(404).json({ error: 'Photo not found.' })
    return
  }
  res.json(photo)
}

export async function listPhotos(req: Request, res: Response) {
  const view = views.find((v) => v === req.query.view) ?? 'all'
  res.json(await photoService.listPhotos(view))
}

export async function createPhoto(req: Request, res: Response) {
  if (!req.file) {
    res.status(400).json({ error: 'Please choose a JPG, PNG or WebP image (max 10 MB).' })
    return
  }
  const lastModified = Number(req.body?.lastModified) || null
  res.status(201).json(await photoService.addPhoto(req.file, lastModified))
}

export async function setFavorite(req: Request<{ id: string }>, res: Response) {
  const isFavorite = req.body?.isFavorite
  if (typeof isFavorite !== 'boolean') {
    res.status(400).json({ error: 'isFavorite must be true or false.' })
    return
  }
  sendPhoto(res, await photoService.setFavorite(req.params.id, isFavorite))
}

export async function moveToTrash(req: Request<{ id: string }>, res: Response) {
  sendPhoto(res, await photoService.moveToTrash(req.params.id))
}

export async function restorePhoto(req: Request<{ id: string }>, res: Response) {
  sendPhoto(res, await photoService.restore(req.params.id))
}

export async function deleteForever(req: Request<{ id: string }>, res: Response) {
  const deleted = await photoService.deleteForever(req.params.id)
  if (!deleted) {
    res.status(404).json({ error: 'Photo not found in Recently deleted.' })
    return
  }
  res.json({ ok: true })
}

export async function downloadPhoto(req: Request<{ id: string }>, res: Response) {
  const file = await photoService.getDownload(req.params.id)
  if (!file) {
    res.status(404).json({ error: 'Photo not found.' })
    return
  }
  res.download(file.filePath, file.name) // sends the file with a "save as" header
}