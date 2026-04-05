import { useCallback, useEffect } from 'react'

import { getHistory, searchHistory } from '@/lib/api'
import { useImageStore } from '@/store/imageStore'
import { useDebounce } from '@/hooks/useDebounce'

export function useFetchImages() {
    const page = useImageStore((state) => state.page)
    const pageSize = useImageStore((state) => state.pageSize)
    const query = useImageStore((state) => state.query)
    const startDate = useImageStore((state) => state.startDate)
    const endDate = useImageStore((state) => state.endDate)

    const setImages = useImageStore((state) => state.setImages)
    const setLoading = useImageStore((state) => state.setLoading)
    const setError = useImageStore((state) => state.setError)

    const debouncedQuery = useDebounce(query, 350)

    const refetch = useCallback(async () => {
        setLoading(true)
        setError('')
        try {
            const payload = debouncedQuery
                ? await searchHistory({
                    q: debouncedQuery,
                    page,
                    pageSize,
                    startDate,
                    endDate,
                })
                : await getHistory({ page, pageSize, startDate, endDate })

            setImages(payload.items || [], payload.total || 0)
        } catch (error) {
            setError(error instanceof Error ? error.message : 'Failed to fetch images')
        } finally {
            setLoading(false)
        }
    }, [debouncedQuery, endDate, page, pageSize, setError, setImages, setLoading, startDate])

    useEffect(() => {
        refetch()
    }, [refetch])

    return { refetch }
}

