<template>
    <Dialog v-model:visible="visible" :draggable="false" :header="title" modal :style="style" @afterHide="onAfterHide">
        <div style="display: flex; align-items: flex-start; gap: 1rem">
            <InfoIcon/>
            <i v-if="iconCls" :class="iconCls" style="font-size: 1.75rem"/>

            <div style="flex: 1; white-space: pre-line">
                {{ message }}
            </div>
        </div>

        <template #footer>
            <Button autofocus :label="okText" @click="close"/>
        </template>
    </Dialog>
</template>

<script>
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
        "iconCls": {
            "type": String,
            "default": "fa-solid fa-triangle-exclamation",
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
