import Sequelize from 'sequelize';
import UsuarioController from './controllers/usuario';
import ConteudoController from './controllers/conteudo';
import ConfigController from './controllers/config';
import usuarioFactory from './models/Usuario';
import configFactory from './models/Config';
import conteudoFactory from './models/Conteudo';
import galeriaFactory from './models/Galeria';
import imagemFactory from './models/Imagem';
import enderecoFactory from './models/Endereco';
import infoSiteFactory from './models/InfoSite';
import menuFactory from './models/Menu';
import auth from './auth';
import config from './config/config';

const checks = [
	UsuarioController,
	ConteudoController,
	ConfigController,
	usuarioFactory,
	configFactory,
	conteudoFactory,
	auth,
	config,
];

if (checks.some(item => typeof item === 'undefined')) {
	throw new Error('smoke: missing module export');
}

const sequelize = new Sequelize(
	config.database,
	config.username,
	config.password,
	{ ...config.params, logging: false },
);

const Config = configFactory(sequelize, Sequelize.DataTypes);
galeriaFactory(sequelize, Sequelize.DataTypes);
imagemFactory(sequelize, Sequelize.DataTypes);
enderecoFactory(sequelize, Sequelize.DataTypes);
infoSiteFactory(sequelize, Sequelize.DataTypes);
conteudoFactory(sequelize, Sequelize.DataTypes);
menuFactory(sequelize, Sequelize.DataTypes);
const Usuario = usuarioFactory(sequelize, Sequelize.DataTypes);

if (Config.name !== 'config' || Usuario.name !== 'usuario') {
	throw new Error('smoke: unexpected model names');
}

if (typeof Usuario.isPassword !== 'function') {
	throw new Error('smoke: Usuario.isPassword missing');
}

sequelize.close();
console.log('smoke ok');
