<template>
    <div/>
</template>

<script>

// import ResetPasswordDialog from "#src/components/reset-password.dialog";

// XXX
var ResetPasswordDialog = null;

export default {
    async mounted () {
        if ( ResetPasswordDialog ) {
            await this.$openDialog( ResetPasswordDialog, { "header": l10n( "Reset password" ) } );
        }

        this.$router.replace( "/" );
    },
};
</script>
