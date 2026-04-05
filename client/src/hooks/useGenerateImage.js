import { generateImage } from '@/lib/api'
import { useImageStore } from '@/store/imageStore'

export function useGenerateImage() {
    const prependImage = useImageStore((state) => state.prependImage)
    const setGenerating = useImageStore((state) => state.setGenerating)
    const setError = useImageStore((state) => state.setError)

    async function runGeneration(prompt) {
        setGenerating(true)
        setError('')
        try {
            const payload = await generateImage(prompt)
            prependImage(payload)
            return payload
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Generation failed'
            setError(message)
            throw error
        } finally {
            setGenerating(false)
        }
    }

    return { runGeneration }
}

