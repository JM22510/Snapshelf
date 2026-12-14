import { supabase } from '../config/supabase.ts'

// The bucket you create in the Supabase dashboard (Storage -> New bucket, set to public)
const bucket = 'photos'

function files() {
    return supabase.storage.from(bucket)
}

export async function uploadFile(filename: string, data: Buffer, contentType: string) {
    const { error } = await files().upload(filename, data, { contentType })
    if (error) throw error
}

export async function deleteFile(filename: string) {
    const { error } = await files().remove([filename])
    if (error) throw error
}

// The permanent address of the image, used by <img> in the browser
export function publicUrl(filename: string) {
    return files().getPublicUrl(filename).data.publicUrl
}

// A temporary address (valid 60 seconds) that makes the browser save the file under saveAs
export async function downloadUrl(filename: string, saveAs: string) {
    const { data, error } = await files().createSignedUrl(filename, 60, { download: saveAs })
    if (error) throw error
    return data.signedUrl
}