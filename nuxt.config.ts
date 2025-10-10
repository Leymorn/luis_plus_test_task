// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    ssr: false,
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    css: ['~/assets/styles/main.scss'],
    modules: ['@nuxt/icon'],
    icon: {
        customCollections: [
            {
                prefix: 'my-icons',
                dir: './app/assets/my-icons',
            },
        ],
    },
})
