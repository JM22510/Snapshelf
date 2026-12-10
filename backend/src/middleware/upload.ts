import path from "node:path";
import {randomUUID} from "node:crypto";
import multer from "multer";
import {uploadsDir} from "../config/path.ts";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"])


export const upload = multer({
    storage: multer.diskStorage({
        destination: uploadsDir,
        filename: (_req, file, cb) => {
            cb(null, randomUUID() + path.extname(file.originalname).toLocaleLowerCase)
        },
    }),
    limits: {fileSize: 10 * 1024 * 1024},
    fileFilter: (_req, file, cb) => cb(null, allowedTypes.has(file.mimetype)),
})

