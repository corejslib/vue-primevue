<template>
    <section class="auth-view">
        <h2 class="auth-heading">
            {{ l10n(`Sign up`) }}
        </h2>

        <!-- oauth -->
        <OauthContainer @tap="_oauthTap"/>

        <form class="auth-form" novalidate @submit.prevent="_submit">
            <div class="auth-field">
                <label for="signup-email">{{ l10n(`Email address`) }}</label>

                <InputText id="signup-email" v-model.trim="email" autocomplete="username" fluid :invalid="!!errors.email" name="email" :placeholder="l10n(`Enter your email address`)" type="email"/>

                <Message v-if="errors.email" severity="error" size="small" variant="simple">
                    {{ errors.email }}
                </Message>
            </div>

            <div class="auth-field">
                <label for="signup-password">{{ l10n(`Password`) }}</label>

                <PasswordInput id="signup-password" v-model="password" autocomplete="new-password" :invalid="!!errors.password" name="password" :placeholder="l10n(`Enter password`)"/>

                <Message v-if="errors.password" severity="error" size="small" variant="simple">
                    {{ errors.password }}
                </Message>
            </div>

            <div class="auth-field">
                <label for="signup-confirmed-password">{{ l10n(`Confirm password`) }}</label>

                <PasswordInput id="signup-confirmed-password" v-model="confirmedPassword" autocomplete="new-password" :invalid="!!errors.confirmedPassword" name="confirmedPassword" :placeholder="l10n(`Confirm password`)"/>

                <Message v-if="errors.confirmedPassword" severity="error" size="small" variant="simple">
                    {{ errors.confirmedPassword }}
                </Message>
            </div>

            <div class="auth-footer">
                <Button severity="secondary" variant="text" @click="back">
                    <i class="fa-solid fa-arrow-left"/>
                    {{ l10n(`Back`) }}
                </Button>

                <Button type="submit">
                    {{ l10n(`Sign up`) }}
                </Button>
            </div>
        </form>
    </section>
</template>

<script>
import Button from "primevue/button";
import InputText from "primevue/inputtext";
import Message from "primevue/message";
import OauthContainer from "#src/components/oauth.container";
import PasswordInput from "./password.input";

const EMAIL_REGEXP = /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/v,
    STRONG_PASSWORD_REGEXP = /^(?=.*\p{Ll})(?=.*\p{Lu})(?=.*\d).{8,}$/v;

export default {
    "components": { Button, InputText, Message, OauthContainer, PasswordInput },

    "emits": [ "signin" ],

    data () {
        return {
            "email": "",
            "password": "",
            "confirmedPassword": "",
            "errors": {},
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
            this.password = "";
            this.confirmedPassword = "";
            this.errors = {};
        },

        _validate () {
            const errors = {};

            if ( !this.email ) {
                errors.email = l10n( "This field is required" );
            }
            else if ( !EMAIL_REGEXP.test( this.email ) ) {
                errors.email = l10n( "Invalid email address" );
            }

            if ( !this.password ) {
                errors.password = l10n( "This field is required" );
            }
            else if ( !this.$app.settings.allowWeakPasswords && !STRONG_PASSWORD_REGEXP.test( this.password ) ) {
                errors.password = l10n( "Use at least 8 characters with uppercase and lowercase letters and a digit" );
            }

            if ( !this.confirmedPassword ) {
                errors.confirmedPassword = l10n( "This field is required" );
            }
            else if ( this.password !== this.confirmedPassword ) {
                errors.confirmedPassword = l10n( "Passwords do not match" );
            }

            this.errors = errors;

            return !Object.keys( errors ).length;
        },

        _submit () {
            if ( !this._validate() ) return;

            this._signUp( this.email, { "password": this.password } );
        },

        _oauthTap ( oauthProvider ) {
            this._signUp( { oauthProvider } );
        },

        async _signUp ( email, fields ) {
            this.$app.mask();

            const res = await this.$app.signUp( email, fields );

            if ( res.ok ) {

                // sign in
                if ( res.data?.token ) return;

                this.$app.unmask();

                this.$toast( res, 5000 );

                this.back();
            }
            else {
                this.$app.unmask();

                this.$toast( res );
            }
        },
    },
};
</script>
