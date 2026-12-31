var path = require("path");
var HTMLWebpackPlugin = require('html-webpack-plugin');
module.exports = {
    //Entry file to check
    entry: "./src/index.js",
    //The output folder representation
    module: {
        rules: [
        {
            //check for the extension name as css
            //if its so, apply the following loaders
          test: /\.css$/,
          //Firstly css-loader
          use: ["style-loader", "css-loader"]
        },
        {
          test: /\.scss$/, 
          //Firstly, we are converting to css
          //secondly injecting inside bundle.js
          //Thirdly, injecting inside DOM
          //remember the flow is from right to left
          use: ["style-loader", "css-loader", "sass-loader"]

        }
      ]
    },
    plugins: [new HTMLWebpackPlugin({
      template: "./src/index.html"
    })]
};