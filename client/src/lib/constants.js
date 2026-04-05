export const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || ''

export const API_PREFIX = '/api/v1'

export const ENDPOINTS = {
    generate: `${API_PREFIX}/generate`,
    history: `${API_PREFIX}/history`,
    search: `${API_PREFIX}/search`,
}

export const DATE_FILTER_OPTIONS = [
    { label: 'All time', value: 'all' },
    { label: 'Today', value: 'today' },
    { label: 'Last 7 days', value: '7d' },
    { label: 'Last 30 days', value: '30d' },
]

export const DEFAULT_PAGE_SIZE = 12

