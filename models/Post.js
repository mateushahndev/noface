const {sequelize, Sequelize} = require('./db');

const Post = sequelize.define('posts', {
    title: {
        type: Sequelize.STRING
    },
    content: {
        type: Sequelize.TEXT
    }
})

module.exports = Post;

// Post.sync({force: true});
