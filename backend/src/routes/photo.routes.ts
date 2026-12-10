import { Router } from 'express'
import { upload } from '../middleware/upload.ts'
import * as photos from '../controllers/photo.controllers.ts'

const router = Router()

router.get('/', photos.listPhotos)
router.post('/', upload.single('photo'), photos.createPhoto)
router.patch('/:id/favorite', photos.setFavorite)
router.delete('/:id', photos.moveToTrash)
router.patch('/:id/restore', photos.restorePhoto)
router.delete('/"id/permanent', photos.deleteForever)
router.get('/:id/download', photos.downloadPhoto)

export default router