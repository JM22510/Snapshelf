import type { Photo } from '../types/photo.ts'

export type PhotoGroup = { key: string; label: string; photos: Photo[] }

function dayKey(date: Date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
}

function labelFor(date: Date, now: Date) {
    const yesterday = new Date(now)
    yesterday.setDate(now.getDate() - 1)

    if (dayKey(date) === dayKey(now)) return 'Today'
    if (dayKey(date) === dayKey(yesterday)) return 'Yesterday'

    const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' }
    if (date.getFullYear() !== now.getFullYear()) options.year = 'numeric'
    return new Intl.DateTimeFormat('en-US', options).format(date)
}

// Expects photos already sorted newest first (the server does that)
export function groupByDate(photos: Photo[], now = new Date()): PhotoGroup[] {
    const groups = new Map<string, PhotoGroup>()

    for (const photo of photos) {
        const date = new Date(photo.takenAt)
        const key = dayKey(date)
        let group = groups.get(key)
        if (!group) {
        group = { key, label: labelFor(date, now), photos: [] }
        groups.set(key, group)
        }
        group.photos.push(photo)
    }

    return [...groups.values()]
}