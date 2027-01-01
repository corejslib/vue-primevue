<template>
    <Dialog v-model:visible="visible" :draggable="false" :header="title" modal :style="style" @afterHide="onAfterHide">
        <div>{{ message }}</div>

        <InputText v-model="value" autofocus fluid style="margin-top: 12px" @keydown.enter="close(value)"/>

        <template #footer>
            <Button class="min-w-30" :label="cancelText" severity="secondary" @click="close(null)"/>

            <Button class="min-w-30" :label="okText" @click="close(value)"/>
        </template>
    </Dialog>
</template>

<script>
export default {
    "props": {
        "title": {
            "type": String,
            "default": undefined,
        },
        "width": {
            "type": [ Number, String ],
            "default": 450,
        },
        "message": {
            "type": String,
            "default": "",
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
            "value": "",
            "result": null,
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
