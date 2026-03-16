const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    context: path.resolve(__dirname, 'src'),
    entry: './index.js',
    mode: 'development',
    devtool: 'inline-source-map',
    output: {
        filename: 'shop.js',
        path: path.resolve(__dirname, 'production'),
        clean: true
    },
    devServer: {
        contentBase: './production',
        historyApiFallback: true
    },
    plugins: [
        new HtmlWebpackPlugin({
            title: 'Интернет-магазин',
            template: path.resolve(__dirname, './src/template.html'),
            filename: 'index.html'
        })
    ],
    module: {
        rules: [
            /* Babel */
            {
                test: /\.m?js$/,
                exclude: /(node_modules)/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ["@babel/preset-react"]
                    }
                }
            },
            /* CSS */
            {
                test: /\.m?css$/i,
                use: ['style-loader', 'css-loader']
            },
            /* Картинки */
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource'
            },
            /* Шрифты */
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i,
                type: 'asset/resource'
            },
        ]
    }
}