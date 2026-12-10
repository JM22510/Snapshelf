import { Plus } from 'lucide-react'
import { useRef } from 'react'

type Props = { onFiles: (files: File[]) => void }

export default function UploadButton({ onFiles }: Props) {
    const inputRef = useRef<HTMLInputElement>(null)

    return (
        <>
        {/* The real file input stays hidden; our button opens it */}
        <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            hidden
            onChange={(event) => {
            const files = Array.from(event.target.files ?? [])
            event.target.value = '' // lets you pick the same file again later
            if (files.length > 0) onFiles(files)
            }}
        />
        <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-[15px] font-semibold text-ink transition duration-150 hover:brightness-110 active:scale-95"
        >
            <Plus size={18} aria-hidden />
            Upload
        </button>
        </>
    )
}