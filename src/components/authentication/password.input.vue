<template>
    <IconField>
        <InputPassword :id="id" v-model:mask="mask" :autocomplete="autocomplete" fluid :invalid="invalid" :modelValue="modelValue" :name="name" :placeholder="placeholder" @update:modelValue="onUpdate"/>

        <InputIcon :aria-label="toggleLabel" :aria-pressed="!mask" role="button" tabindex="0" @click="toggle" @keydown.enter.prevent="toggle" @keydown.space.prevent="toggle">
            <i :class="mask ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash'"/>
        </InputIcon>
    </IconField>
</template>

<script>
import IconField from "primevue/iconfield";
import InputIcon from "primevue/inputicon";
import InputPassword from "primevue/inputpassword";

export default {
    "components": { IconField, InputIcon, InputPassword },

    "props": {
        "modelValue": {
            "type": String,
            "default": "",
        },
        "id": {
            "type": String,
            "required": true,
        },
        "name": {
            "type": String,
            "required": true,
        },
        "placeholder": {
            "type": String,
            "default": "",
        },
        "autocomplete": {
            "type": String,
            "default": "current-password",
        },
        "invalid": {
            "type": Boolean,
            "default": false,
        },
    },

    "emits": [ "update:modelValue" ],

    data () {
        return {
            "mask": true,
        };
    },

    "computed": {
        toggleLabel () {
            return this.mask
                ? l10n( "Show password" )
                : l10n( "Hide password" );
        },
    },

    // hide the password again, when the panel is switched
    deactivated () {
        this.mask = true;
    },

    "methods": {
        onUpdate ( value ) {
            this.$emit( "update:modelValue", value );
        },

        toggle () {
            this.mask = !this.mask;
        },
    },
};
</script>
