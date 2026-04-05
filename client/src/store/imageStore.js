import { create } from 'zustand'

import { DEFAULT_PAGE_SIZE } from '@/lib/constants'

export const useImageStore = create((set) => ({
    images: [],
    recentImages: [],
    total: 0,
    page: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    query: '',
    startDate: '',
    endDate: '',
    isLoading: false,
    isGenerating: false,
    error: '',

    setImages: (items, total) => set(() => ({ images: items, total })),
    setRecentImages: (items) => set(() => ({ recentImages: items })),
    prependImage: (item) =>
        set((state) => ({
            recentImages: [item, ...state.recentImages].slice(0, 6),
            images: [item, ...state.images],
            total: state.total + 1,
        })),
    removeImage: (id) =>
        set((state) => ({
            recentImages: state.recentImages.filter((img) => img.id !== id),
            images: state.images.filter((img) => img.id !== id),
            total: Math.max(0, state.total - 1),
        })),

    setPage: (page) => set(() => ({ page })),
    setQuery: (query) => set(() => ({ query, page: 1 })),
    setDateRange: ({ startDate, endDate }) => set(() => ({ startDate, endDate, page: 1 })),

    setLoading: (isLoading) => set(() => ({ isLoading })),
    setGenerating: (isGenerating) => set(() => ({ isGenerating })),
    setError: (error) => set(() => ({ error })),
}))

