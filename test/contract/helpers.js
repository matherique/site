import supertest from 'supertest';
import chai from 'chai';
import Joi from 'joi';
import app from '../../app';

global.app = app;
global.request = supertest(app);
global.expect = chai.expect;
global.Joi = Joi;
global.joiAssert = (value, schema) => {
	const { error } = schema.validate(value, { abortEarly: false, convert: false });
	if (error) {
		throw error;
	}
	return value;
};
