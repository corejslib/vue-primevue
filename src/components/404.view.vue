<template>
    <div class="not-found">
        <h1 class="not-found__code">
            404
        </h1>
        <p class="not-found__message">
            {{ l10n("Page not found") }}
        </p>
        <Button @click="gotoHomepage">
            <HomeIcon/>
            {{ l10n("Homepage") }}
        </button>
    </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

function gotoHomepage () {
    router.push( "/" );
}
</script>

<style scoped>
.not-found {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    min-height: 100vh;
    padding: 1.5rem;
    text-align: center;
}

.not-found__code {
    margin: 0;
    font-size: clamp(6rem, 28vw, 20rem);
    font-weight: 800;
    line-height: 0.9;
    letter-spacing: -0.04em;
}

.not-found__message {
    margin: 0 0 1rem;
    font-size: clamp(1.25rem, 4vw, 2rem);
    opacity: 0.7;
}
</style>
