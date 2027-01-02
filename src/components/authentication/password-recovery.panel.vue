<template>
    <section class="auth-view">
        <h2 class="auth-heading">
            {{ l10n(`Password recovery`) }}
        </h2>

        <form class="auth-form" novalidate @submit.prevent="_submit">
            <div class="auth-field">
                <label for="recovery-email">{{ l10n(`Email address`) }}</label>

                <InputText id="recovery-email" v-model.trim="email" autocomplete="username" fluid :invalid="!!error" name="email" :placeholder="l10n(`Enter your email address`)" type="email"/>

                <Message v-if="error" severity="error" size="small" variant="simple">
                    {{ error }}
                </Message>
            </div>

            <div class="auth-footer">
                <Button severity="secondary" variant="text" @click="back">
                    <i class="fa-solid fa-arrow-left"/>
                    {{ l10n(`Back`) }}
                </Button>

                <Button type="submit">
                    {{ l10n(`Recover`) }}
                </Button>
            </div>
        </form>
    </section>
</template>

<script>
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import Message from "primevue/message";

const EMAIL_REGEXP = /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/v;

export default {
    "components": { Button, InputText, Message },

    "emits": [ "signin" ],

    data () {
        return {
            "email": "",
            "error": null,
        };
    },

    created () {
        this._backListener = this.back.bind( this );
    },

    activated () {
        this.$app.on( "device/back-button", this._backListener );
    },

    deactivated () {
        this.$app.off( "device/back-button", this._backListener );
    },

    "methods": {
        back () {
            this._reset();

            this.$emit( "signin" );
        },

        _reset () {
            this.email = "";
            this.error = null;
        },

        _validate () {
            this.error = null;

            if ( !this.email ) {
                this.error = l10n( "This field is required" );
            }
            else if ( !EMAIL_REGEXP.test( this.email ) ) {
                this.error = l10n( "Invalid email address" );
            }

            return !this.error;
        },

        async _submit () {
            if ( !this._validate() ) return;

            this.$app.mask();

            const res = await this.$api.call( "session/send-password-recovery-email", this.email );

            this.$app.unmask();

            if ( !res.ok ) {
                this.$toast( res );
            }
            else {
                this.$toast( l10n( "Password change instructions were sent to the email address, associated with your account." ), 5000 );

                this.back();
            }
        },
    },
};
</script>
