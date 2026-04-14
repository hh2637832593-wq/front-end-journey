// vue.config.js
module.exports = {
    outputDir: '../../../target/classes/static',
    devServer: {
        port: 8085,
        proxy: {
            '/rest': {
                target: 'http://localhost:8080',
                changeOrigin: true
            }
        }
    },
}
