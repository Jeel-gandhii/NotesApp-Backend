const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
const { log } = require('console');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    fs.readdir('./files', function (err, files) {
        res.render('index', { files: files });
    })
});
app.get('/file/:filename', (req, res) => {
    const filename = req.params.filename;
    fs.readFile(`./files/${filename}`,'utf-8', function (err, data) {
        res.render('show',{filename:req.params.filename ,filedata:data});
    });
});

app.get('/edit/:filename', (req, res) => {
    res.render('edit',{filename:req.params.filename});
});

app.post('/edit', (req, res) => {
    fs.rename(`./files/${req.body.previous}`, `./files/${req.body.new}`, function (err) {
        res.redirect('/');
    });
});

app.post('/create', (req, res) => {
    const fileName = req.body.tasktittle.split(' ').join('') + ".txt";
    fs.writeFile(`./files/${fileName}`, req.body.taskdescription, function (err) {
        if (err) {
            return res.send("Error writing file");
        }
        res.redirect('/');
    });
});


app.listen(3000);