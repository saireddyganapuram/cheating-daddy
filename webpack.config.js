const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const fs = require('fs');

class CopyCheddarPlugin {
    apply(compiler) {
        compiler.hooks.afterEmit.tap('CopyCheddarPlugin', () => {
            const src = path.resolve(__dirname, 'src/renderer/cheddar.js');
            const dest = path.resolve(__dirname, 'dist/cheddar.js');
            fs.copyFileSync(src, dest);
        });
    }
}

module.exports = {
    mode: 'development',
    entry: './src/renderer/index.jsx',
    target: 'electron-renderer',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'renderer.js',
    },
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env', '@babel/preset-react'],
                    },
                },
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
            },
        ],
    },
    resolve: {
        extensions: ['.js', '.jsx'],
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/renderer/index.html',
        }),
        new CopyCheddarPlugin(),
    ],
};
