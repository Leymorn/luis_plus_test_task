export const stickerAPI = {
    getSticker: async () => {
        const blob = await $fetch('https://cataas.com/cat', {
            responseType: 'blob',
        })
        return URL.createObjectURL(blob as Blob)
    },
}
