import path from "node:path";
import { fileURLToPath } from "node:url";
import WebpackComponent from "@corejslib/vue/webpack-components/main";
import { PrimeVueResolver } from "@primevue/auto-import-resolver";
import Components from "unplugin-vue-components/webpack";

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

    get webpackCssRules () {

        // tailwind resolves imports from the real path of symlinked packages
        process.env.NODE_PATH = path.join( this.context, "node_modules" );

        const rules = {
            ...super.webpackCssRules,
        };

        rules.use = [

            //
            ...rules.use,
            fileURLToPath( import.meta.resolve( "@tailwindcss/webpack" ) ),
        ];

        return rules;
    }

    // protected
    _buildWebpackConfig () {
        const config = super._buildWebpackConfig();

        config.optimization.splitChunks.cacheGroups[ "froala-editor" ] = {
            "name": "froala-editor",
            "test": /froala-editor[\/\\]/v,
            "priority": -9,
            "chunks": "all",
        };

        config.optimization.splitChunks.cacheGroups[ "amcharts5" ] = {
            "name": "amcharts5",
            "test": /@amcharts[\/\\]amcharts5[\/\\]/v,
            "priority": -9,
            "chunks": "all",
        };

        config.optimization.splitChunks.cacheGroups[ "pdf" ] = {
            "name": "pdf",
            "test": /pdfjs-dist[\/\\]/v,
            "priority": -9,
            "chunks": "all",
        };

        config.optimization.splitChunks.cacheGroups[ "fontawesome" ] = {
            "name": "fa",
            "test": /@fortawesome[\/\\]/v,
            "priority": -9,
            "chunks": "all",
        };

        config.plugins.push(
            Components( {
                "resolvers": [ PrimeVueResolver() ],
            } )
        );

        return config;
    }
}
