<template>
    <Dialog v-model:visible="visible" :draggable="false" :header="title" modal :style="style" @afterHide="onAfterHide">
        <div class="flex gap-4 items-start">
            <component :is="icon" v-if="icon" class="shrink-0 size-12!"/>

            <div class="flex-1 whitespace-pre-line">
                {{ message }}
            </div>
        </div>

        <template #footer>
            <Button autofocus class="min-w-30" :label="okText" @click="close"/>
        </template>
    </Dialog>
</template>

<script>
import ExclamationTriangleIcon from "@primeicons/vue/exclamation-triangle";

export default {
    "props": {
        "title": {
            "type": String,
            "default": () => l10n( "Warning" ),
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
            "default": () => ExclamationTriangleIcon,
        },
        "okText": {
            "type": String,
            "default": () => l10n( "Ok" ),
        },
    },

    data () {
        return {
            "visible": true,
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
        close () {
            this.visible = false;
        },

        onAfterHide () {
            this.$close();
        },
    },
};
</script>
