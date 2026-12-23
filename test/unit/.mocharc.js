module.exports = {
	require: ['@babel/register', './test/unit/helpers.js'],
	reporter: 'spec',
	slow: 5000,
	exit: true,
	spec: ['test/unit/**/*.js'],
	ignore: ['test/unit/helpers.js', 'test/unit/.mocharc.js'],
};
