<script setup lang="ts">
import { stickerAPI } from '../api'
import { useTryCatchWithLoading } from '~/shared/lib/useTryCatch'

const {
    data: stickerData,
    runWithLoading,
    isLoading,
} = useTryCatchWithLoading(
    async () =>
        await Promise.all([
            stickerAPI.getSticker(),
            stickerAPI.getSticker(),
            stickerAPI.getSticker(),
        ])
)
runWithLoading()
</script>

<template>
    <div class="consultation-sticker">
        <div class="consultation-sticker__title">Консультация эксперта</div>
        <div class="consultation-sticker__images">
            <div
                v-for="i in 3"
                :key="i"
                class="consultation-sticker__images__item"
            >
                <span
                    class="consultation-sticker__images__item__loading"
                    v-if="isLoading"
                    >Loading...</span
                >
                <img
                    v-else-if="stickerData"
                    class="consultation-sticker__images__item__image"
                    :src="stickerData[i - 1]"
                    alt="sticker"
                />
            </div>
        </div>

        <div class="consultation-sticker__controls">
            <button class="consultation-sticker__controls__button">
                Получить консультацию
            </button>

            <Icon
                name="my-icons:arrow-left"
                class="consultation-sticker__controls__icon"
                style="color: var(--primary-gray)"
                size="16"
            />
        </div>
    </div>
</template>

<style scoped lang="scss">
.consultation-sticker {
    position: fixed;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    bottom: 50%;
    transform: translateY(50%);
    right: 20px;
    background-color: var(--background-color);
    border-top-left-radius: 14px;
    border-bottom-left-radius: 14px;
    padding: 22px 2px 23px 2px;
    width: 66px;
    height: 266px;
    overflow: hidden;
    transition: width 0.5s ease-in-out, padding 0.5s ease-in-out;

    &:hover {
        width: 280px;
        padding: 24px;

        .consultation-sticker__title {
            max-height: 56px;
            opacity: 1;
        }

        .consultation-sticker__images {
            max-height: 64px;
            margin-top: 24px;

            &__item {
                top: 0;

                &:nth-child(2) {
                    left: 49px;
                }
                &:nth-child(3) {
                    left: 98px;
                }
            }
        }

        .consultation-sticker__controls {
            &__button {
                right: 0;
                opacity: 1;
            }
            &__icon {
                left: -20px;
                opacity: 0;
            }
        }
    }

    &__title {
        font-family: var(--main-font);
        max-height: 0;
        font-weight: 600;
        font-size: 23px;
        line-height: 100%;
        transition: max-height 0.5s ease-in-out, opacity 0.5s ease-in-out;
        overflow: hidden;
        opacity: 0;
        text-align: center;
    }

    &__images {
        max-height: 152px;
        margin-bottom: 24px;
        margin-top: 0;
        position: relative;
        width: 100%;
        height: 100%;

        transition: margin-top 0.5s ease-in-out, max-height 0.5s ease-in-out;

        &__item {
            position: absolute;
            border: 3px solid var(--background-color);
            background-color: white;
            width: 64px;
            height: 64px;
            border-radius: 16px;

            transition: top 0.5s ease-in-out, left 0.5s ease-in-out;

            &:nth-child(2) {
                top: 32px;
                left: 0;
            }
            &:nth-child(3) {
                top: 64px;
                left: 0;
            }

            &__image {
                width: 100%;
                height: 100%;
                border-radius: 16px;
                object-fit: cover;
            }

            &__loading {
                font-size: 10px;
                padding: 2px;
            }
        }
    }

    &__controls {
        min-height: 50px;
        height: 50px;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;

        &__button {
            width: 100%;
            height: 100%;
            border-radius: 6px;
            padding: 20px 24px;
            font-weight: 500;
            font-size: 16px;
            letter-spacing: 0%;
            display: flex;
            align-items: center;
            border: none;
            color: var(--primary-gray);
            font-family: var(--main-font);
            background-color: white;
            right: -100px;
            transition: right 0.5s ease-in-out, opacity 0.5s ease-in-out;
            position: relative;
            white-space: nowrap;
            opacity: 0;
            cursor: pointer;
        }

        &__icon {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            opacity: 0.4;
            transition: left 0.5s ease-in-out, opacity 0.5s ease-in-out;
        }
    }
}
</style>
