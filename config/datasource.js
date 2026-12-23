import Sequelize from 'sequelize';
import Config from '../models/Config';
import Contato from '../models/Contato';
import Conteudo from '../models/Conteudo';
import Endereco from '../models/Endereco';
import Galeria from '../models/Galeria';
import Imagem from '../models/Imagem';
import InfoSite from '../models/InfoSite';
import Menu from '../models/Menu';
import Newsletter from '../models/Newsletter';
import RedeSocial from '../models/RedeSocial';
import Telefone from '../models/Telefone';
import Usuario from '../models/Usuario';

let database = null;

const modelFactories = [
	Config,
	Contato,
	Conteudo,
	Endereco,
	Galeria,
	Imagem,
	InfoSite,
	Menu,
	Newsletter,
	RedeSocial,
	Telefone,
	Usuario,
];

const loadModels = (sequelize) => {
	const models = {};
	modelFactories.forEach((factory) => {
		const model = factory(sequelize, Sequelize.DataTypes);
		const name = model.name[0].toUpperCase() + model.name.slice(1);
		models[name] = model;
	});
	return models;
};

export default (app) => {
	if (!database) {
		const { config } = app;
		const sequelize = new Sequelize(
			config.database,
			config.username,
			config.password,
			config.params,
		);

		database = {
			sequelize,
			Sequelize,
			models: {},
		};
		database.models = loadModels(sequelize);
		sequelize.sync().then(() => database);
	}
	return database;
};
