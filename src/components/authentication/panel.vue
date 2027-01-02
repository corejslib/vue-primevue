<template>
    <div class="auth">
        <div class="auth-locale">
            <LocaleButton/>
        </div>

        <div class="auth-card" :class="{ 'auth-card--shadow': shadow }">
            <header class="auth-header">
                <span class="auth-title">{{ title }}</span>

                <Button v-if="closable" :aria-label="l10n(`Close`)" rounded severity="secondary" variant="text" @click="close">
                    <i class="fa-solid fa-xmark"/>
                </Button>
            </header>

            <div class="auth-viewport">
                <Transition :name="transition">
                    <KeepAlive>
                        <component :is="activePanel" v-bind="activeProps" @recover="showPasswordRecovery" @signin="showSignin" @signup="showSignup"/>
                    </KeepAlive>
                </Transition>
            </div>
        </div>
    </div>
</template>

<script>
import Button from "primevue/button";
import LocaleButton from "#src/components/locale.button";
import PasswordRecoveryPanel from "./password-recovery.panel";
import SigninPanel from "./signin.panel";
import SignupPanel from "./signup.panel";

export default {
    "components": { Button, LocaleButton, SigninPanel, PasswordRecoveryPanel, SignupPanel },

    "props": {
        "passwordRecoveryEnabled": {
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
            "activePanel": "SigninPanel",
            "transition": "auth-forward",
        };
    },

    "computed": {
        title () {
            return this.$app.settings.title;
        },

        signupEnabled () {
            return this.$app.settings.signupEnabled;
        },

        activeProps () {
            if ( this.activePanel !== "SigninPanel" ) return {};

            return {
                "passwordRecoveryEnabled": this.passwordRecoveryEnabled,
                "signupEnabled": this.signupEnabled,
            };
        },
    },

    "methods": {
        close () {
            this.$emit( "close" );
        },

        showSignin () {
            this._show( "SigninPanel", "auth-back" );
        },

        showPasswordRecovery () {
            this._show( "PasswordRecoveryPanel", "auth-forward" );
        },

        showSignup () {
            this._show( "SignupPanel", "auth-forward" );
        },

        _show ( panel, transition ) {
            this.transition = transition;
            this.activePanel = panel;
        },
    },
};
</script>

<style>
.auth {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.5rem;
    height: 500px;
    max-height: 100dvh;
}

.auth-card {
    display: flex;
    flex: 1;
    flex-direction: column;
    width: 300px;
    max-width: 100%;
    min-height: 0;
    overflow: hidden;
    color: var(--p-content-color);
    background: var(--p-content-background);
    border: 1px solid var(--p-content-border-color);
    border-radius: var(--p-content-border-radius);
}

.auth-card--shadow {
    box-shadow: 0 0.5rem 1.5rem rgb(0 0 0 / 15%);
}

.auth-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 3.5rem;
    padding: 0 0.75rem 0 1rem;
    border-bottom: 1px solid var(--p-content-border-color);
    font-weight: 600;
}

/* both panels share one grid cell, so they can slide at the same time */
.auth-viewport {
    display: grid;
    flex: 1;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
    min-height: 0;
    overflow: hidden;
}

.auth-view {
    display: flex;
    grid-area: 1 / 1;
    flex-direction: column;
    gap: 0.75rem;
    min-height: 0;
    padding: 1rem;
    overflow-y: auto;
}

.auth-heading {
    margin: 0;
    font-size: 1.125rem;
    text-align: center;
}

.auth-form {
    display: flex;
    flex: 1 0 auto;
    flex-direction: column;
    gap: 0.75rem;
}

.auth-field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.auth-footer {
    display: flex;
    justify-content: space-between;
    margin-top: auto;
}

.auth-footer > :last-child {
    margin-left: auto;
}

.auth-forward-enter-active,
.auth-forward-leave-active,
.auth-back-enter-active,
.auth-back-leave-active {
    transition: transform 0.3s ease;
}

.auth-forward-enter-from,
.auth-back-leave-to {
    transform: translateX(100%);
}

.auth-forward-leave-to,
.auth-back-enter-from {
    transform: translateX(-100%);
}

@media (prefers-reduced-motion: reduce) {
    .auth-forward-enter-active,
    .auth-forward-leave-active,
    .auth-back-enter-active,
    .auth-back-leave-active {
        transition: none;
    }
}
</style>
