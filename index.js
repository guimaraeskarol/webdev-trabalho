const express = require("express")
const { engine } = require("express-handlebars")
const bodyParser = require('body-parser')
const path = require("path")

const app = express()

app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())

app.engine('handlebars', engine({ defaultLayout: 'main' }))
app.set('view engine', 'handlebars')

app.use(express.static(path.join(__dirname, 'views/css/'))) 
app.use(express.static(path.join(__dirname, 'views/js/')))
app.use(express.static(path.join(__dirname, 'views/img/')))

app.get("/", (req, res) => {
    res.render('index')
})

app.get("/sobre", (req, res) => {
    res.render("sobre")
})

app.get("/catalogo", (req, res) => {
    res.render("projetos")
})

app.get("/suporte", (req, res) => {
    res.render("contato")
})

app.listen(3000, () => {
    console.log('Loja PurpleLens a correr em http://localhost:3000')
})