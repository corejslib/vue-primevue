<template>
    <Dialog v-model:visible="visible" :draggable="false" :header="title" modal :style="style" @afterHide="onAfterHide">
        <div style="display: flex; align-items: flex-start; gap: 1rem">
            <component :is="icon" v-if="icon" style="flex-shrink: 0; width: 2rem; height: 2rem"/>

            <div style="flex: 1; white-space: pre-line">
                {{ message }}
            </div>
        </div>

        <template #footer>
            <Button class="min-w-30" :label="cancelText" severity="secondary" @click="close(false)"/>

            <Button autofocus class="min-w-30" :label="okText" @click="close(true)"/>
        </template>
    </Dialog>
</template>

<script>
import QuestionCircleIcon from "@primeicons/vue/question-circle";

export default {
    "props": {
        "title": {
            "type": String,
            "default": () => l10n( "Confirmation" ),
        },
        "width": {
            "type": [ Number, String ],
            "default": 450,
        },
        "message": {
            "type": String,
            "default": "",
        },
        "icon": {
            "type": [ Object, Function ],
            "default": () => QuestionCircleIcon,
        },
        "okText": {
            "type": String,
            "default": () => l10n( "Ok" ),
        },
        "cancelText": {
            "type": String,
            "default": () => l10n( "Cancel" ),
        },
    },

    data () {
        return {
            "visible": true,
            "result": false,
        };
    },

    "computed": {
        style () {
            return {
                "width": typeof this.width === "number"
                    ? `${ this.width }px`
                    : this.width,
                "maxWidth": "90vw",
            };
        },
    },

    "methods": {
        close ( result ) {
            if ( !this.visible ) return;

            this.result = result;
            this.visible = false;
        },

        onAfterHide () {
            this.$close( this.result );
        },
    },
};
</script>

<style scoped>
.dialog-body {
    display: flex;
    gap: 12px;
    align-items: center;
}
</style>
