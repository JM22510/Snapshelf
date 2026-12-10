import type { ErrorRequestHandler } from 'express'
import multer from 'multer'

// Express knows this is an error handler because it has 4 parameters
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof multer.MulterError) {
        const message =
        err.code === 'LIMIT_FILE_SIZE' ? 'That file is too large (max 10 MB).' : err.message
        res.status(400).json({ error: message })
        return
    }
    console.error(err)
    res.status(500).json({ error: 'Something went wrong on the server.' })
}