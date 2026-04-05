import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
    return twMerge(clsx(inputs))
}

export function buildQueryString(params = {}) {
    const query = new URLSearchParams()

    Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '') {
            return
        }
        query.set(key, String(value))
    })

    const text = query.toString()
    return text ? `?${text}` : ''
}

export function formatDateTime(value) {
    if (!value) {
        return '-'
    }

    const date = new Date(value)
    if (Number.isNaN(date.getTime())) {
        return '-'
    }

    return date.toLocaleString()
}

export function truncateText(value, maxLength = 96) {
    if (!value || value.length <= maxLength) {
        return value
    }
    return `${value.slice(0, maxLength - 3)}...`
}

export async function downloadFromUrl(url, filename = 'bytecanvas-image.png') {
    try {
        const response = await fetch(url)
        const blob = await response.blob()
        const blobUrl = URL.createObjectURL(blob)
        const anchor = document.createElement('a')
        anchor.href = blobUrl
        anchor.download = filename
        document.body.appendChild(anchor)
        anchor.click()
        anchor.remove()
        URL.revokeObjectURL(blobUrl)
    } catch {
        window.open(url, '_blank')
    }
}

