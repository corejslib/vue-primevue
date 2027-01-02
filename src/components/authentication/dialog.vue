<template>
    <Dialog v-model:visible="visible" :closable="closable" :closeOnEscape="closable" modal @afterHide="onHide">
        <template #container>
            <AuthPanel :closable="closable" :passwordRecoveryEnabled="resetPasswordEnabled" :shadow="shadow" @close="onClose"/>
        </template>
    </Dialog>
</template>

<script>
import Dialog from "primevue/dialog";
import AuthPanel from "./panel";

export default {
    "components": { Dialog, AuthPanel },

    "props": {
        "resetPasswordEnabled": {
            "type": Boolean,
            "default": true,
        },
        "closable": {
            "type": Boolean,
            "default": false,
        },
        "shadow": {
            "type": Boolean,
            "default": true,
        },
    },

    "emits": [ "close" ],

    data () {
        return {
            "visible": true,
        };
    },

    "methods": {
        onClose () {
            this.visible = false;
        },

        onHide () {
            this.$emit( "close" );
        },
    },
};
</script>
