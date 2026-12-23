module.exports = {
	require: ['@babel/register', './test/integration/helpers.js'],
	reporter: 'spec',
	slow: 5000,
	exit: true,
	spec: ['test/integration/**/*.js'],
	ignore: ['test/integration/helpers.js', 'test/integration/.mocharc.js'],
};
