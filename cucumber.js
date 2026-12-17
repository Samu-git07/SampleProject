
require('dotenv').config({
    path: require('path').resolve(__dirname, '.env')
});

module.exports = {
    default: {
        paths: ['features/Login.feature'],
        require: [
            'hooks/**/*.js',
            'step-definitions/**/*.js'
        ],
        format: [
            'progress',
            'html:reports/cucumber-report.html'
        ],
        publishQuiet: true
    }
};
