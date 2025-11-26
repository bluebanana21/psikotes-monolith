/** @type {import('@maizzle/framework').Config} */

module.exports = {
    build: {
        templates: [
            {
            source: 'src/config/email.html',
            destination: {
                path: 'src/config/compiled'
            }
        }
    ]
    }
}