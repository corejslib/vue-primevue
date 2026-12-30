import path from "node:path";
import { fileURLToPath } from "node:url";
import WebpackComponent from "@corejslib/vue/webpack-components/main";
import { PrimeVueResolver } from "@primevue/auto-import-resolver";
import PrimeVueComponentsPlugin from "unplugin-vue-components/webpack";

const resolveDirectory = specifier => fileURLToPath( new URL( ".", import.meta.resolve( specifier ) ) );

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
            this._getPrimeVueComponentsPlugin()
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

    _getPrimeVueComponentsPlugin () {
        return PrimeVueComponentsPlugin( {
            "resolvers": [

                //
                PrimeVueResolver(),
            ],
        } );
    }
}
