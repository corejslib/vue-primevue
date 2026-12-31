<template>
    <Dialog v-model:visible="visible" :draggable="false" :header="title" modal :style="style" @afterHide="onAfterHide">
        <div class="dialog-body">
            <i v-if="iconCls" :class="iconCls"/>

            <div>{{ message }}</div>
        </div>

        <template #footer>
            <Button :label="cancelText" severity="secondary" @click="close(false)"/>

            <Button autofocus :label="okText" @click="close(true)"/>
        </template>
    </Dialog>
</template>

<script>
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
        "iconCls": {
            "type": String,
            "default": "fa-solid fa-circle-question",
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
