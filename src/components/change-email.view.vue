<template>
    <div/>
</template>

<script>

// import AuthorizationDialog from "#src/components/authorization.dialog";

// XXX
var AuthorizationDialog = null;

export default {
    async mounted () {
        const token = [ this.$route.query.token ].flat()[ 0 ];

        if ( token && AuthorizationDialog ) {
            await this.$openDialog( AuthorizationDialog, {
                "header": l10n( "Change email" ),
                "data": {
                    "emailHint": false,
                    "authorize": async options => {
                        const res = await this.$api.call( "account/set-email-by-token", token, options );

                        if ( res.ok ) this.$toast( l10n( "Email address changed" ) );

                        return res;
                    },
                },
            } );
        }

        this.$router.replace( "/" );
    },
};
</script>
