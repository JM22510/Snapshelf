import express from 'express'
import cors from 'cors'
import { uploadsDir } from './config/path.ts'
import { errorHandler } from './middleware/errorhandlers.ts'
import photosRouter from './routes/photo.routes.ts'

const app = express()

app.use(cors({ origin: process.env.CLIENT_ORIGIN }))
app.use(express.json())
app.use('/uploads', express.static(uploadsDir))

app.get('/api/health', (_req, res) => {
    res.json({ ok: true })
})
app.use('/api/photos', photosRouter)

app.use(errorHandler) 

export default app