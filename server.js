const express = require('express');
const {engine} = require('express-handlebars');
const {sequelize, Sequelize} = require('./models/db');
const Post = require('./models/Post');

// config express e body
const app = express();
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// config handlebars
app.engine('handlebars', engine({defaultLayout: 'main'}));
app.set('view engine', 'handlebars');

//rotas get
app.get('/', (_, res) => {

    Post.findAll({order: [['id', 'DESC']]}).then(data => {
        
        res.render('posts', {posts: data});
    })
})

app.get('/postar', (req, res) => {

    res.render('newpost');
})

//rotas post 
app.post('/postar', (req, res) => {

    const {title, content} = req.body;

    Post.create({

        title: title,
        content: content
    }).then(_ => console.log("Postado")).catch(e => console.log(e));

    res.redirect('/');
})

const port = 4042;
app.listen(port, _ => console.log(`Porta http://localhost:${port}`));
