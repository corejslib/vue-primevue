<template>
    <div class="viewport fixed inset-0" :class="ready ? 'overflow-auto' : 'viewport-loading overflow-hidden'">
        <component :is="'router-view'" v-if="ready"/>

        <div v-else class="viewport-skeleton flex flex-col fixed inset-0 box-border px-4 pt-4 overflow-hidden">
            <div class="viewport-skeleton-toolbar flex gap-4 items-center mb-6">
                <Skeleton height="2.25rem" width="10rem"/>

                <Skeleton borderRadius="2rem" class="mx-auto" height="2.25rem" width="35%"/>

                <Skeleton shape="circle" size="2.25rem"/>
            </div>

            <div class="viewport-skeleton-grid grid flex-1 grid-cols-[repeat(3,calc((100%-2rem)/4.5))] justify-center gap-x-4 gap-y-[0.89rem] content-start min-h-0 overflow-hidden">
                <div v-for="n in 60" :key="n">
                    <div class="viewport-skeleton-thumbnail aspect-video">
                        <Skeleton borderRadius="5px" height="100%" width="100%"/>
                    </div>

                    <div class="viewport-skeleton-info flex gap-[0.33rem] mt-[0.33rem]">
                        <Skeleton class="shrink-0" shape="circle" size="1rem"/>

                        <div class="viewport-skeleton-text flex flex-1 flex-col gap-[0.22rem]">
                            <Skeleton height="0.44rem" width="90%"/>

                            <Skeleton height="0.44rem" width="60%"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <ToastComponent position="bottom-center"/>

        <Teleport to="body">
            <div v-if="masked" class="viewport-mask fixed inset-0 size-full z-10000 flex flex-col gap-4 items-center justify-center bg-[var(--p-mask-background,rgba(0,0,0,0.4))]">
                <div class="flex flex-col items-center gap-3.5 py-7 px-10 rounded-2xl bg-[var(--p-content-background,#fff)] text-[var(--p-text-color,#333)] shadow-[0_8px_32px_rgba(0,0,0,0.2)]">
                    <ProgressSpinner animationDuration="1s" class="size-16!" fill="transparent" stroke-width="10"/>

                    <div class="text-[16px] font-medium tracking-[0.02em]">
                        {{ l10n("Loading") }}...
                    </div>
                </div>
            </div>
        </Teleport>
    </div>
</template>

<script>
import VueViewport from "@corejslib/vue/viewport";
import ProgressSpinner from "primevue/progressspinner";
import Skeleton from "primevue/skeleton";
import ToastComponent from "primevue/toast";

export default {
    "components": { ProgressSpinner, Skeleton, ToastComponent },

    "extends": VueViewport,

    data () {
        return {
            "masked": false,
        };
    },

    "methods": {

        // public
        mask () {
            this.masked = true;
        },

        unmask () {
            this.masked = false;
        },
    },
};
</script>
