export type UseTryCatchCallback<T, U extends unknown[]> = (
    ...args: U
) => Promise<Awaited<T>> | T

export function useTryCatch<TArgs extends unknown[], TResult>(
    callback: UseTryCatchCallback<TResult, TArgs>
) {
    return async (...args: TArgs): Promise<TResult | undefined> => {
        try {
            return await callback(...args)
        } catch (error) {
            console.error(error)
        }
    }
}

export function useTryCatchWithLoading<TArgs extends unknown[], TResult>(
    callback: UseTryCatchCallback<TResult, TArgs>
) {
    const data = ref<TResult | null>(null)
    const isLoading = ref(false)

    const safeCallback = useTryCatch(callback)

    const runWithLoading = async (...args: TArgs) => {
        isLoading.value = true

        try {
            const result = await safeCallback(...args)
            data.value = result
        } finally {
            isLoading.value = false
        }
    }

    return {
        data,
        isLoading,
        runWithLoading,
    }
}
