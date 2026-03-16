const Sequelize = require('sequelize');

const sequelize = new Sequelize('redesocialanonima', 'root', '@Mdx9902gold', {
    dialect: 'mysql',
    dialectOptions: {
        socketPath: '/var/lib/mysql/mysql.sock'
    }
});

module.exports = {
    Sequelize: Sequelize,
    sequelize: sequelize
}

// sequelize.authenticate().then(() => console.log("Sucesso!")).catch(e => console.log("Erro: " + e));