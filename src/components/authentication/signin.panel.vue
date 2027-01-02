<template>
    <section class="auth-view">
        <h2 class="auth-heading">
            {{ l10n(`Sign in`) }}
        </h2>

        <!-- oauth -->
        <OauthContainer @tap="_oauthTap"/>

        <form class="auth-form" novalidate @submit.prevent="_submit">
            <div class="auth-field">
                <label for="signin-email">{{ l10n(`Email address`) }}</label>

                <InputText id="signin-email" v-model.trim="email" autocomplete="username" fluid :invalid="!!errors.email" name="email" :placeholder="l10n(`Enter your email address`)" type="email"/>

                <Message v-if="errors.email" severity="error" size="small" variant="simple">
                    {{ errors.email }}
                </Message>
            </div>

            <div class="auth-field">
                <label for="signin-password">{{ l10n(`Password`) }}</label>

                <PasswordInput id="signin-password" v-model="password" :invalid="!!errors.password" name="password" :placeholder="l10n(`Enter password`)"/>

                <Message v-if="errors.password" severity="error" size="small" variant="simple">
                    {{ errors.password }}
                </Message>
            </div>

            <!-- password recovery -->
            <Button v-if="passwordRecoveryEnabled" variant="link" @click="showPasswordRecovery">
                {{ l10n(`Forgot password?`) }}
            </Button>

            <!-- sign up -->
            <Button v-if="signupEnabled" variant="link" @click="showSignup">
                {{ l10n(`Do not have account? Sign up`) }}
            </Button>

            <div class="auth-footer">
                <Button type="submit">
                    {{ l10n(`Sign in`) }}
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

const EMAIL_REGEXP = /^[^\s@]+@[^\s@][^\s.@]*\.[^\s@]+$/v;

export default {
    "components": { Button, InputText, Message, OauthContainer, PasswordInput },

    "props": {
        "signupEnabled": {
            "type": Boolean,
            "default": false,
        },
        "passwordRecoveryEnabled": {
            "type": Boolean,
            "default": false,
        },
    },

    "emits": [ "recover", "signup" ],

    data () {
        return {
            "email": "",
            "password": "",
            "errors": {},
        };
    },

    "methods": {
        showPasswordRecovery () {
            this.$emit( "recover" );
        },

        showSignup () {
            this.$emit( "signup" );
        },

        _validate () {
            const errors = {};

            if ( !this.email ) {
                errors.email = l10n( "This field is required" );
            }
            else if ( !EMAIL_REGEXP.test( this.email ) ) {
                errors.email = l10n( "Invalid email address" );
            }

            if ( !this.password ) errors.password = l10n( "This field is required" );

            this.errors = errors;

            return !Object.keys( errors ).length;
        },

        _submit () {
            if ( !this._validate() ) return;

            this._signIn( {
                "email": this.email,
                "password": this.password,
            } );
        },

        _oauthTap ( oauthProvider ) {
            this._signIn( { oauthProvider } );
        },

        async _signIn ( options ) {
            this.$app.mask();

            const res = await this.$app.signIn( options );

            if ( !res.ok ) {
                this.$app.unmask();

                this.$toast( res );
            }
        },
    },
};
</script>
