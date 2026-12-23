module.exports = {
	require: ['@babel/register', './test/contract/helpers.js'],
	reporter: 'spec',
	slow: 5000,
	exit: true,
	spec: ['test/contract/**/*.js'],
	ignore: ['test/contract/helpers.js', 'test/contract/.mocharc.js'],
};
