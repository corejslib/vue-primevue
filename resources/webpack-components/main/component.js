import path from "node:path";
import { fileURLToPath } from "node:url";
import WebpackComponent from "@corejslib/vue/webpack-components/main";
import { PrimeVueResolver } from "@primevue/auto-import-resolver";
import VueComponentsPlugin from "unplugin-vue-components/webpack";

const resolveDirectory = specifier => fileURLToPath( new URL( ".", import.meta.resolve( specifier ) ) );

const primeIconsResolver = name => {
    if ( !name.endsWith( "Icon" ) ) return;

    const iconName = name
        .slice( 0, -4 )
        .replaceAll( /(?<=[\da-z])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])|(?<=[a-z])(?=\d)/gv, "-" )
        .toLowerCase();

    return {
        "name": "default",
        "as": name,
        "from": `@primeicons/vue/${ iconName }`,
    };
};

export default class extends WebpackComponent {

    // static
    static get location () {
        return import.meta.dirname;
    }

    // properties
    get webpackResolveAlias () {
        return {
            ...super.webpackResolveAlias,
            "#vue": "@corejslib/vue-primevue",
            "#primelocale": resolveDirectory( "primelocale/js/en.js" ),
        };
    }

    // protected
    async _buildWebpackConfig () {
        const config = await super._buildWebpackConfig();

        config.plugins.push(

            //
            this._getVueComponentsPlugin()
        );

        return config;
    }

    _getCssRule () {

        // tailwind resolves imports from the real path of symlinked packages
        process.env.NODE_PATH = path.join( this.context, "node_modules" );

        const rule = {
            ...super._getCssRule(),
        };

        rule.use = [

            //
            ...rule.use,
            fileURLToPath( import.meta.resolve( "@tailwindcss/webpack" ) ),
        ];

        return rule;
    }

    _getVueComponentsPlugin () {
        return VueComponentsPlugin( this._getVueComponentsPluginOptions() );
    }

    _getVueComponentsPluginOptions () {
        return {
            "resolvers": [
                PrimeVueResolver(),

                // must follow PrimeVueResolver, because "InputIcon" also ends with "Icon"
                primeIconsResolver,
            ],
        };
    }
}
