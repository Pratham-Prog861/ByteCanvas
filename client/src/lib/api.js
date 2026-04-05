import { API_BASE_URL, ENDPOINTS } from '@/lib/constants'
import { buildQueryString } from '@/lib/utils'

async function request(path, options = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    })

    const contentType = response.headers.get('content-type') || ''
    const payload = contentType.includes('application/json')
        ? await response.json()
        : null

    if (!response.ok) {
        const message = payload?.detail || 'Request failed'
        throw new Error(message)
    }

    return payload
}

export function generateImage(prompt) {
    return request(ENDPOINTS.generate, {
        method: 'POST',
        body: JSON.stringify({ prompt }),
    })
}

export function getHistory({ page, pageSize, startDate, endDate }) {
    const query = buildQueryString({
        page,
        page_size: pageSize,
        start_date: startDate,
        end_date: endDate,
    })
    return request(`${ENDPOINTS.history}${query}`)
}

export function searchHistory({ q, page, pageSize, startDate, endDate }) {
    const query = buildQueryString({
        q,
        page,
        page_size: pageSize,
        start_date: startDate,
        end_date: endDate,
    })
    return request(`${ENDPOINTS.search}${query}`)
}

export function deleteImage(imageId) {
    return request(`${ENDPOINTS.history}/${imageId}`, {
        method: 'DELETE',
    })
}

export function getImage(imageId) {
    return request(`${ENDPOINTS.history}/${imageId}`)
}

